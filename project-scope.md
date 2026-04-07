# AI-Powered Ticket Management System

## Problem

We receive hundreds of support emails daily. Agents manually read, classify, and respond to each ticket — a process that is slow, inefficient, and often results in impersonal, repetitive responses.

## Solution

An AI-powered ticket management system that automatically classifies, prioritizes, and generates responses for support tickets. This enables faster, more personalized communication while allowing agents to focus on complex issues.

## Features

- Convert incoming support emails into tickets  
- AI-generated, human-friendly responses using a knowledge base  
- Ticket listing with filtering and sorting  
- Detailed ticket view  
- AI-powered ticket classification  
- AI-generated summaries  
- AI-suggested replies  
- User management (admin only)  
- Dashboard to view and manage all tickets  

## V1 Scope (Confirmed)

### Roles

- System is initialized with a default `admin` user  
- `Admin` can create and manage `agent` users  

### Ticket Status Lifecycle

- Allowed statuses: `open`, `resolved`, `closed`  
- Transition flow: `open → resolved → closed`  
- Direct transition from `open → closed` is not allowed  
- `Closed` tickets cannot be reopened  
- Both `admin` and `agent` can update ticket status  

### Ticket Categories

Each ticket must belong to one category:
- `general question`
- `technical question`
- `refund request`

- Categories can be updated by both `admin` and `agent`

### Assignment

- Ticket assignment is handled manually  

### Required Fields

Mandatory fields for ticket creation:
- `subject`
- `requester email`
- `category`

Additional fields are required for `refund request` tickets.