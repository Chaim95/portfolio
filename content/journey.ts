import type { JourneyStep } from "./types";

// "From sensor to screen": one reading's path through the kind of system Chaim builds.
// Generic architecture only, nothing specific to any employer.
export const journey: JourneyStep[] = [
  {
    id: "sensor",
    station: "Sensor",
    tech: "Linux controller",
    title: "A reading is taken",
    body: "A controller running Linux samples a sensor and stamps the reading with the time it was taken. From here on, every hop races against that timestamp.",
  },
  {
    id: "network",
    station: "Network",
    tech: "UDP",
    title: "Sent without waiting",
    body: "The reading leaves as a UDP datagram, with no handshake and no retransmission. In a real-time system a late reading is worth less than a lost one, because the next one is already on its way.",
  },
  {
    id: "service",
    station: "Service",
    tech: "C++",
    title: "Received and checked",
    body: "A C++ service reads the datagram on a dedicated thread, checks it, and hands it to worker threads through a queue, so a slow step never holds up the network.",
  },
  {
    id: "bus",
    station: "Bus",
    tech: "DDS",
    title: "Published to whoever needs it",
    body: "The service publishes the reading on a DDS topic. Every service that subscribed receives it, and quality-of-service settings decide what happens when one of them falls behind.",
  },
  {
    id: "memory",
    station: "Same machine",
    tech: "Shared memory",
    title: "Shared without copying",
    body: "Services on the same machine skip the network: the reading is written once into shared memory and read in place, guarded so that no one ever reads half a write.",
  },
  {
    id: "screen",
    station: "Screen",
    tech: "WPF",
    title: "On the operator's screen",
    body: "A desktop client draws the value as it arrives. When the operator changes a setting, the command travels back along the same path, the other way.",
  },
];
