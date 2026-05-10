export class Queue<T> {
    private items: T[] = [];
    private head: number = 0;  

    enqueue(item: T): void {
        this.items.push(item);
    }

    dequeue(): T | undefined {
        if (this.isEmpty()) return undefined;
        return this.items[this.head++];
    }

    peek(): T | undefined {
        return this.items[this.head];
    }

    isEmpty(): boolean {
        return this.head >= this.items.length;
    }

    getSize(): number {
        return this.items.length - this.head;
    }
}