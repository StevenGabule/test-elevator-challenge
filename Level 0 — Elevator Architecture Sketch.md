Level 0 — Elevator Architecture Sketch

What Do We Need to Track?

The Elevator:

- Current floor (starts at 0, the lobby)
- Direction of travel (up or down)
- Total floors traversed (efficiency metric)
- Total stops made (efficiency metric)

The People:

- Name (who they are)
- Current floor (where they're waiting)
- Drop-off floor (where they want to go)

Two Collections:

- Requests — people waiting on a floor for the elevator to arrive
- Riders — people currently inside the elevator

How Does a Modern Elevator Work?

1. A person presses the button on their floor (a request is created)
2. The elevator moves toward that floor one floor at a time
3. At every floor along the way, the elevator checks:
   - Is someone here waiting to be picked up? → open doors, they become a rider
   - Does a rider need to get off here? → open doors, remove the rider
4. Each time the doors open, that's a stop
5. Each floor the elevator passes counts toward floors traversed
6. When no one is left to pick up or drop off, the elevator is idle

Pickup and Drop-off Strategy (FIFO)

- First come, first served — the first person to request determines where the elevator heads
- As the elevator travels toward that destination, it services anyone along the way
- Once the first request is fulfilled, the next request (or remaining rider) determines the next target

The Lifecycle

IDLE → receive request → MOVE toward pickup floor
→ at each floor: check pickups & dropoffs
→ picked up rider → MOVE toward drop-off floor
→ at each floor: check pickups & dropoffs
→ all riders dropped, no requests → IDLE (or return to lobby)
