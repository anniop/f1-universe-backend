class RequestQueue {
  constructor(delay = 300) {
    this.queue = []
    this.running = false
    this.delay = delay
  }

  add(fn) {
    return new Promise((resolve, reject) => {
      this.queue.push({ fn, resolve, reject })
      if (!this.running) this.run()
    })
  }

  async run() {
    this.running = true
    while (this.queue.length > 0) {
      const { fn, resolve, reject } = this.queue.shift()
      try {
        const result = await fn()
        resolve(result)
      } catch (e) {
        reject(e)
      }
      await new Promise(r => setTimeout(r, this.delay))
    }
    this.running = false
  }
}

module.exports = new RequestQueue(350)
