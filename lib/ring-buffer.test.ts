import { describe, expect, it } from "vitest";
import { RingBuffer } from "./ring-buffer";

describe("RingBuffer", () => {
  it("rejects a capacity that is not a positive integer", () => {
    expect(() => new RingBuffer(0)).toThrow(RangeError);
    expect(() => new RingBuffer(-3)).toThrow(RangeError);
    expect(() => new RingBuffer(2.5)).toThrow(RangeError);
  });

  it("keeps samples in order until it is full", () => {
    const buffer = new RingBuffer(4);
    buffer.push(1);
    buffer.push(2);
    buffer.push(3);
    expect(buffer.size).toBe(3);
    expect(buffer.toArray()).toEqual([1, 2, 3]);
    expect(buffer.at(0)).toBe(1);
    expect(buffer.at(2)).toBe(3);
  });

  it("overwrites the oldest sample once full", () => {
    const buffer = new RingBuffer(3);
    for (const value of [1, 2, 3, 4, 5]) buffer.push(value);
    expect(buffer.size).toBe(3);
    expect(buffer.toArray()).toEqual([3, 4, 5]);
  });

  it("wraps around many times without losing order", () => {
    const buffer = new RingBuffer(5);
    for (let value = 1; value <= 103; value++) buffer.push(value);
    expect(buffer.toArray()).toEqual([99, 100, 101, 102, 103]);
  });

  it("refuses indexes outside the samples it holds", () => {
    const buffer = new RingBuffer(3);
    buffer.push(1);
    expect(() => buffer.at(1)).toThrow(RangeError);
    expect(() => buffer.at(-1)).toThrow(RangeError);
  });

  it("averages the newest samples", () => {
    const buffer = new RingBuffer(4);
    for (const value of [10, 20, 30, 40, 50]) buffer.push(value);
    expect(buffer.meanOfLast(2)).toBe(45);
    expect(buffer.meanOfLast(100)).toBe(35);
  });

  it("reports NaN for the mean and max of an empty buffer", () => {
    const buffer = new RingBuffer(2);
    expect(buffer.meanOfLast(5)).toBeNaN();
    expect(buffer.max()).toBeNaN();
  });

  it("finds the largest sample", () => {
    const buffer = new RingBuffer(3);
    for (const value of [16.7, 33.4, 8.3]) buffer.push(value);
    expect(buffer.max()).toBe(33.4);
  });

  it("starts empty again after clear", () => {
    const buffer = new RingBuffer(3);
    buffer.push(1);
    buffer.push(2);
    buffer.clear();
    expect(buffer.size).toBe(0);
    buffer.push(7);
    expect(buffer.toArray()).toEqual([7]);
  });
});
