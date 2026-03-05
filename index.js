class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(element) {
    this.items.push(element);
  }

  dequeue() {
    if (this.isEmpty()) {
      return "Queue is empty";
    }
    return this.items.shift();
  }

  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  printQueue() {
    console.log(this.items);
  }
}

class PrinterQueue {
  constructor() {
    this.queue = new Queue();
  }

  addJob(name, pages) {
    const job = { name, pages };
    this.queue.enqueue(job);
    console.log(`Job added: ${name} (${pages} pages)`);
  }

  processJob() {
    if (this.queue.isEmpty()) {
      console.log("No jobs in the queue.");
      return;
    }

    const job = this.queue.dequeue();
    console.log(`Printing: ${job.name} - ${job.pages} pages`);
  }

  printJobs() {
    console.log("Current Queue:");
    this.queue.printQueue();
  }
}


const printer = new PrinterQueue();

printer.addJob("Alice", 5);
printer.addJob("Bob", 10);
printer.addJob("Charlie", 3);

printer.printJobs();

printer.processJob();
printer.processJob();

printer.printJobs();
