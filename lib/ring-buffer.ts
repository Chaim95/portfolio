// A fixed-capacity circular buffer of numbers, the same structure a real-time
// system uses for a rolling window of measurements: pushing never allocates,
// and once full, each new sample overwrites the oldest one.

export class RingBuffer {
  private readonly data: Float64Array;
  private readonly capacity: number;
  private start = 0;
  private count = 0;

  constructor(capacity: number) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new RangeError(`capacity must be a positive integer, got ${capacity}`);
    }
    this.capacity = capacity;
    this.data = new Float64Array(capacity);
  }

  /** Number of samples held, at most the capacity. */
  get size(): number {
    return this.count;
  }

  push(value: number): void {
    const index = (this.start + this.count) % this.capacity;
    this.data[index] = value;
    if (this.count < this.capacity) {
      this.count += 1;
    } else {
      this.start = (this.start + 1) % this.capacity;
    }
  }

  /** The sample `i` places after the oldest one (0 is the oldest). */
  at(i: number): number {
    if (!Number.isInteger(i) || i < 0 || i >= this.count) {
      throw new RangeError(`index ${i} is outside 0..${this.count - 1}`);
    }
    return this.data[(this.start + i) % this.capacity];
  }

  /** Mean of the newest `n` samples, or NaN when the buffer is empty. */
  meanOfLast(n: number): number {
    const k = Math.min(n, this.count);
    if (k <= 0) return Number.NaN;
    let sum = 0;
    for (let i = this.count - k; i < this.count; i++) sum += this.at(i);
    return sum / k;
  }

  /** Largest sample held, or NaN when the buffer is empty. */
  max(): number {
    if (this.count === 0) return Number.NaN;
    let result = Number.NEGATIVE_INFINITY;
    for (let i = 0; i < this.count; i++) result = Math.max(result, this.at(i));
    return result;
  }

  clear(): void {
    this.start = 0;
    this.count = 0;
  }

  /** Samples from oldest to newest. */
  toArray(): number[] {
    return Array.from({ length: this.count }, (_, i) => this.at(i));
  }
}
