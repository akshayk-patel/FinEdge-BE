// Simple in-memory cache with TTL expiry

class Cache {
  constructor() {
    this.store = new Map();
  }

  // Set a value with optional TTL (in milliseconds)
  set(key, value, ttl = 60000) {
    const expiry = Date.now() + ttl;
    this.store.set(key, { value, expiry });
    return true;
  }

  // Get a value (returns null if expired or not found)
  get(key) {
    const item = this.store.get(key);
    
    if (!item) {
      return null;
    }

    // Check if expired
    if (Date.now() > item.expiry) {
      this.store.delete(key);
      return null;
    }

    return item.value;
  }

  // Check if key exists and is not expired
  has(key) {
    return this.get(key) !== null;
  }

  // Delete a specific key
  delete(key) {
    return this.store.delete(key);
  }

  // Clear all cached data
  clear() {
    this.store.clear();
  }

  // Get cache stats
  stats() {
    let validCount = 0;
    let expiredCount = 0;
    const now = Date.now();

    for (const [, item] of this.store) {
      if (now > item.expiry) {
        expiredCount++;
      } else {
        validCount++;
      }
    }

    return {
      totalEntries: this.store.size,
      validEntries: validCount,
      expiredEntries: expiredCount
    };
  }

  // Cleanup expired entries
  cleanup() {
    const now = Date.now();
    let removed = 0;

    for (const [key, item] of this.store) {
      if (now > item.expiry) {
        this.store.delete(key);
        removed++;
      }
    }

    return removed;
  }
}

// Create singleton instance
const cache = new Cache();

// Auto-cleanup every 5 minutes
setInterval(() => {
  cache.cleanup();
}, 300000);

module.exports = cache;

