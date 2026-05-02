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

# Stage 2

## Frontend Implementation

Stage 2 extends the notification system by implementing a responsive frontend interface using React and Vite.

The frontend application was built inside the `notification_app_fe` folder and runs on `http://localhost:5173`.

## Features Implemented

### 1. Notifications Dashboard
A clean dashboard UI was created to display notifications in two sections:
- Priority Inbox
- All Notifications

### 2. Priority Inbox
The Priority Inbox displays the top 5 highest priority notifications.

Priority is calculated using:
- Placement = 3
- Result = 2
- Event = 1

If two notifications have the same priority, the latest notification is ranked first based on timestamp.

### 3. All Notifications List
All notifications fetched from the API are displayed in a separate list below the priority section.

### 4. Filtering
A dropdown filter is provided to filter notifications by:
- All
- Placement
- Result
- Event

### 5. Read / Unread Toggle
Each notification can be marked as Read or Unread using a toggle button.
Read state is managed in frontend state.

### 6. Responsive UI
The frontend is fully responsive:
- Desktop view uses grid layout
- Mobile view collapses cards into single-column layout

### 7. API Integration
Notifications are fetched from:

http://20.207.122.201/evaluation-service/notifications

Authorization is handled using Bearer token in request headers.

## Tech Stack
- React
- Vite
- CSS
- Fetch API

## Notes
The frontend was designed with focus on:
- clean layout
- usability
- responsiveness
- clear prioritization of important notifications