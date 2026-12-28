---
title: How to Integrate Context.dev with Better Auth and Let Users Bring Their Own Credits
summary: Learn how to integrate Context.dev with Better Auth using OAuth and let users access web data using their own workspace credits without sharing API keys.
date: "2026-12-28T20:23:07+05:30"
author: Shivam Gupta
tags:
  - Context.dev
  - Better Auth
  - OAuth 2.0
  - Account Linking
  - Web Search
  - Next.js
  - TypeScript
---

![Better Auth × Context.dev banner featuring the @evensurface/better-auth-context-dev package name, with white logos and ASCII cherry blossoms on a blue background.](https://ik.imagekit.io/kssalcgip/portfolio/posts/how-to-integrate-context-dev-with-better-auth-and-let-users-bring-their-own-credits/cherry-blossom-ascii-large.png)

If you're building an AI assistant, research tool, or an application that requires web search, web scraping, or content extraction, you might not want to cover the API costs for every user.

One option is to ask users to provide their own API keys. However, this introduces additional friction and credential management responsibilities.

If your application already uses Better Auth, there's another approach.

The [`@evensurface/better-auth-context-dev`](https://github.com/evensurface/better-auth-context-dev) plugin lets users connect their Context.dev accounts through OAuth. This allows your application to make API requests using credits from the user's own Context.dev workspace.

With OAuth, your application receives a short-lived access token instead of a long-lived API key. This reduces the risks associated with API key leaks, limits access to approved permissions, and allows users to revoke access at any time.

In this guide, we'll set up the plugin, implement web search using both the Context.dev REST API and TypeScript SDK, and look at how to display the user's remaining workspace credits.

## What is Context.dev?

[Context.dev](https://www.context.dev/) provides APIs for web search, scraping, content extraction, company enrichment, and other web data operations.

Through its OAuth 2.0 support, applications can access these APIs on behalf of their users. The `@evensurface/better-auth-context-dev` plugin brings this functionality to Better Auth, with support for sign-in, sign-up, account linking, and server-side access token retrieval.

## Getting started

For this example, we'll use Next.js with the App Router, Node.js 22.18 or newer, and an existing Better Auth 1.7 setup.

### 1. Install the plugin

```bash
pnpm add @evensurface/better-auth-context-dev
```

### 2. Create a Context.dev OAuth application

Head over to your Context.dev dashboard and register a new Server OAuth application.

Configure the redirect URL for your application. With Better Auth 1.7 and its default authentication base path, the URL looks like this:

```text
http://localhost:3000/api/auth/callback/context-dev
```

Replace `localhost:3000` with your application's domain.

![Creating a Server Application in Context.dev OAuth Dashboard](https://ik.imagekit.io/kssalcgip/portfolio/posts/how-to-integrate-context-dev-with-better-auth-and-let-users-bring-their-own-credits/creating-a-server-application-in-context-dev-oauth-dashboard.png)

Once you've created the application, add the client ID and client secret to your server environment variables.

```env
CONTEXT_DEV_CLIENT_ID=your_client_id
CONTEXT_DEV_CLIENT_SECRET=your_client_secret
```

Keep the client secret on the server and never expose it to client-side code.

You can learn more about registering an application in the [Context.dev OAuth documentation](https://docs.context.dev/oauth-apps).

### 3. Configure Better Auth

Add the `contextDevOAuth` plugin to your existing Better Auth server configuration.

```ts
// lib/auth.ts

import { betterAuth } from "better-auth";
import { contextDevOAuth } from "@evensurface/better-auth-context-dev";

export const auth = betterAuth({
  // keep your existing better auth configuration here

  account: {
    // encrypt oauth tokens before storing them
    encryptOAuthTokens: true,
  },

  plugins: [
    contextDevOAuth({
      clientId: process.env.CONTEXT_DEV_CLIENT_ID!,
      clientSecret: process.env.CONTEXT_DEV_CLIENT_SECRET!,

      // permissions requested from the user
      scopes: {
        "data:execute": true,
        "logs:read": true,
      },
    }),
  ],
});
```

Here, we're requesting two OAuth permissions:

- `data:execute` - Allows the application to perform web searches, scraping, and other supported data operations.
- `logs:read` - Allows the application to retrieve workspace usage information, which we'll use later.

The plugin automatically requests the `profile` scope for user identity.

We're also enabling Better Auth's built-in OAuth token encryption through `encryptOAuthTokens: true` to protect OAuth credentials stored in the database.

With Better Auth 1.7, no additional client-side configuration is required.

## Connecting a Context.dev account

Users can either sign in with Context.dev directly or link it to an existing account.

### Sign in or sign up with Context.dev

To add Context.dev as an authentication provider, use Better Auth's `signIn.social` method.

```ts
import { authClient } from "@/lib/auth-client";

// authenticate the user with context.dev
await authClient.signIn.social({
  provider: "context-dev",
  callbackURL: "/dashboard",
});
```

The same method handles both sign-in and sign-up. By default, Better Auth creates an account for new users and signs in returning users.

### Link an existing Context.dev account

If your users already sign in through GitHub, Google, or another authentication provider, they can connect their Context.dev account separately.

```ts
import { authClient } from "@/lib/auth-client";

// link context.dev to the currently authenticated user
await authClient.linkSocial({
  provider: "context-dev",
  callbackURL: "/dashboard",
});
```

This is particularly useful for existing applications that want to offer web search, scraping, or other Context.dev capabilities without changing how users normally authenticate.

Account linking follows your existing Better Auth account-linking configuration. By default, Better Auth requires the email addresses to match when manually linking accounts.

![Application dashboard showing the Connect Context.dev button](https://ik.imagekit.io/kssalcgip/portfolio/posts/how-to-integrate-context-dev-with-better-auth-and-let-users-bring-their-own-credits/Application%20dashboard%20showing%20the%20Connect%20Context.dev%20button.png)

After being redirected to Context.dev, users can select their workspace and review the permissions your application is requesting.

![Context.dev OAuth consent screen showing workspace selection and requested permissions](https://ik.imagekit.io/kssalcgip/portfolio/posts/how-to-integrate-context-dev-with-better-auth-and-let-users-bring-their-own-credits/Context.dev%20OAuth%20consent%20screen%20showing%20workspace%20selection%20and%20requested%20permissions.png)

Once the user approves access, Better Auth handles the OAuth callback and stores the associated account and tokens.

Your application can now make authorized API requests using that connection.

## Retrieving the Context.dev OAuth access token

Now that the user has connected their Context.dev account, we need to retrieve their OAuth access token before making API requests.

The plugin provides a helper called `getContextDevOAuthAccessTokenResult` for this purpose.

```ts
import { getContextDevOAuthAccessTokenResult } from "@evensurface/better-auth-context-dev";
import { headers } from "next/headers";

// import the better auth server instance
import { auth } from "@/lib/auth";

// retrieve the authenticated user's context.dev access token
const result = await getContextDevOAuthAccessTokenResult(
  auth.api,
  await headers(),
);
```

The helper accepts two arguments:

| Argument | Description |
|---|---|
| `auth.api` | The server-side API of your Better Auth instance, imported from `@/lib/auth`, where Better Auth is configured. |
| `headers` | The current request headers, which Better Auth uses to identify the authenticated user. |

The helper finds the user's first linked Context.dev account and retrieves its access token through Better Auth.

On success, it returns:

```ts
{
  accessToken: "your_oauth_access_token"
}
```

If token retrieval fails, it returns a structured error:

```ts
{
  accessToken: null,
  error: "ACCOUNT_NOT_LINKED",
  status: null
}
```

The `error` field tells us why token retrieval failed, while `status` contains the HTTP error status when available.

For example, `AUTHENTICATION_REQUIRED` indicates that the user needs to sign in, while `ACCOUNT_NOT_LINKED` indicates that the user hasn't connected their Context.dev account.

Better Auth handles token refresh, so we don't need to implement our own refresh logic.

For the complete list of error codes, see the [plugin documentation](https://github.com/evensurface/better-auth-context-dev#handle-token-retrieval-errors).

## Performing web searches using Context.dev OAuth

Once we have the user's OAuth access token, we can use it with either the Context.dev REST API or the official TypeScript SDK.

### Method 1: Using the Context.dev REST API

Let's create a server action that accepts a search query and returns up to five web search results.

```ts
"use server";

import { getContextDevOAuthAccessTokenResult } from "@evensurface/better-auth-context-dev";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function searchContextDev(query: string) {
  // retrieve the current user's context.dev access token
  const result = await getContextDevOAuthAccessTokenResult(
    auth.api,
    await headers(),
  );

  if (!result.accessToken) {
    throw new Error("Context.dev connection unavailable");
  }

  // perform a web search using the user's oauth access token
  const response = await fetch("https://api.context.dev/v1/search", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${result.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      limit: 5,
    }),
    cache: "no-store",
    redirect: "error",
  });

  if (!response.ok) {
    throw new Error("Search failed");
  }

  const data = await response.json();

  // return the search results, not the access token
  return data.results;
}
```

We're passing the user's OAuth access token as a Bearer credential instead of an API key. Billable requests use the authorized workspace's credits, while the access token stays on the server.

For additional search parameters and filtering options, see the [Context.dev web search documentation](https://docs.context.dev/search/web).

### Method 2: Using the official Context.dev TypeScript SDK

If you prefer working with an SDK instead of making HTTP requests directly, you can use the official Context.dev TypeScript SDK.

Install the SDK:

```bash
pnpm add context.dev
```

We can rewrite the same server action using the SDK.

```ts
"use server";

import ContextDev from "context.dev";
import { getContextDevOAuthAccessTokenResult } from "@evensurface/better-auth-context-dev";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function searchContextDev(query: string) {
  // retrieve the current user's context.dev access token
  const result = await getContextDevOAuthAccessTokenResult(
    auth.api,
    await headers(),
  );

  if (!result.accessToken) {
    throw new Error("Context.dev connection unavailable");
  }

  // initialize the sdk using the user's oauth access token
  const client = new ContextDev({
    apiKey: result.accessToken,
  });

  // perform a web search using the connected workspace
  const search = await client.search({
    query,
    limit: 5,
  });

  // return the search results to the client
  return search.results;
}
```

Although the SDK's configuration property is named `apiKey`, it also accepts a Context.dev OAuth access token.

Initialize the SDK on the server for each user's request rather than sharing a single SDK instance across multiple users.

### Putting it together

We can now connect our server action to a search input and display the returned results in our application.

Let's try searching for:

> What is the Vercel AI SDK?

![Application displaying Context.dev web search results using the connected user's workspace credits](https://ik.imagekit.io/kssalcgip/portfolio/posts/how-to-integrate-context-dev-with-better-auth-and-let-users-bring-their-own-credits/Application%20displaying%20Context.dev%20web%20search%20results%20using%20the%20connected%20user's%20workspace%20credits.png)

We now have a web search integration where users can use their own Context.dev workspace credits without manually providing API keys.

These examples are intentionally simplified. Production applications should also implement appropriate input validation, rate limiting, and error handling.

## Security considerations

Context.dev OAuth access tokens are valid for one hour, and users can revoke your application's access at any time.

When implementing this integration:

- Request only the OAuth permissions your application needs.
- Enable Better Auth's OAuth token encryption.
- Keep client secrets, access tokens, and refresh tokens on the server.
- Avoid exposing credentials in client-side responses or logs.
- Review Better Auth's token retrieval and refresh endpoints if your application only requires server-side access.

## Bonus: Checking Context.dev workspace credits

Since users are spending their own workspace credits, you might want to display their remaining balance within your application.

The plugin provides a `getContextDevWorkspaceUsage` helper that accepts an OAuth access token with the `logs:read` permission.

```ts
import {
  getContextDevOAuthAccessTokenResult,
  getContextDevWorkspaceUsage,
} from "@evensurface/better-auth-context-dev";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function getWorkspaceUsage() {
  // retrieve the current user's context.dev access token
  const result = await getContextDevOAuthAccessTokenResult(
    auth.api,
    await headers(),
  );

  if (!result.accessToken) {
    throw new Error("Context.dev connection unavailable");
  }

  // retrieve usage information for the connected workspace
  const { usage, error } = await getContextDevWorkspaceUsage(
    result.accessToken,
  );

  if (!usage) {
    throw new Error(error);
  }

  // return the workspace usage information
  return usage;
}
```

The helper returns a usage object containing the following properties:

| Property | Description |
|---|---|
| `creditsRemaining` | Available workspace credits |
| `creditsUsed` | Credits used during the current period, when available |
| `plan` | Current subscription plan, when available |
| `nextRefill` | Upcoming credit refill details, or `null` if unavailable |

We can use this information to create a small workspace usage panel alongside our search interface.

![Workspace usage panel displaying remaining credits, used credits, subscription plan, and next refill](https://ik.imagekit.io/kssalcgip/portfolio/posts/how-to-integrate-context-dev-with-better-auth-and-let-users-bring-their-own-credits/Workspace%20usage%20panel%20displaying%20remaining%20credits,%20used%20credits,%20subscription%20plan,%20and%20next%20refill.png)

The helper also provides structured errors, allowing applications to distinguish between missing permissions, authentication failures, rate limits, and other API errors.

If your application doesn't need workspace usage information, you can simply omit the `logs:read` permission from your configuration.

## Beyond web search

The same approach works with other Context.dev APIs, including web scraping, content extraction, company enrichment, and website monitoring. Just make sure your application requests the appropriate OAuth permissions.

**Disclosure:** I'm the creator and maintainer of `@evensurface/better-auth-context-dev`. The plugin is open source, and feedback is welcome.

- [GitHub repository](https://github.com/evensurface/better-auth-context-dev)
- [npm package](https://www.npmjs.com/package/@evensurface/better-auth-context-dev)
- [Live demo](https://better-auth-context-dev-demo.vercel.app/)
