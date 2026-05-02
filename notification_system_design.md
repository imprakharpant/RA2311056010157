# Notification System Design

## Overview

The goal of this system is to identify and surface the top 10 most important notifications from a larger notification stream. The solution prioritizes notifications based on business importance and recency so that users see the most relevant updates first.

## Ranking Strategy

Each notification is assigned a priority weight based on its type:

- Placement = 3
- Result = 2
- Event = 1

This ensures placement-related notifications are always treated as the highest priority, followed by result updates, then general events.

## Sorting Logic

Notifications are ranked using two levels of sorting:

1. Priority weight (descending)
2. Timestamp (descending)

This means notifications are first ordered by importance. If two notifications have the same priority, the newer notification is ranked higher.

This produces a stable and predictable priority inbox.

## Top 10 Selection

After sorting, only the first 10 notifications are selected.

This keeps the output concise and focused while surfacing the most important items first.

## Time Complexity

The dominant operation is sorting.

- Fetching notifications: O(n)
- Sorting notifications: O(n log n)
- Selecting top 10: O(1)

Overall complexity is O(n log n), which is efficient for the given use case.

## Logging Integration

A reusable logging middleware was added to track key execution events.

Logs are captured for:

- stage start
- notification fetch start
- notification fetch success
- ranking start
- top 10 generation

This improves observability and helps track execution flow without relying on console-based debugging.

## Scalability

This approach is easy to extend.

Future improvements can include:

- unread/read state support
- user-specific prioritization
- dynamic weight configuration
- pagination for large notification streams
- persistent storage integration