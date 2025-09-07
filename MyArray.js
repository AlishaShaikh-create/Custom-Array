class MyArray {
    constructor() {
        this.data = {};
        this.length = 0;
    }

    // Add item to the end
    push(item) {
        this.data[this.length] = item;
        this.length++;
        return this.length;
    }

    // Remove and return last item
    pop() {
        if (this.length === 0) return undefined;
        const lastItem = this.data[this.length - 1];
        delete this.data[this.length - 1];
        this.length--;
        return lastItem;
    }

    // Get item at specific index
    get(index) {
        return this.data[index];
    }

    // Delete item at index and shift remaining
    delete(index) {
        if (index >= this.length || index < 0) return undefined;
        const item = this.data[index];
        for (let i = index; i < this.length - 1; i++) {
            this.data[i] = this.data[i + 1];
        }
        delete this.data[this.length - 1];
        this.length--;
        return item;
    }

    // Print all items
   print() {
   
    let elements = [];
    for (let i = 0; i < this.length; i++) {
        elements.push(this.data[i]);
    }
    const result = `[${elements.join(', ')}]`;
    console.log(result);


    }

    reverse() {
        const reversed = {};
        for (let i = 0; i < this.length; i++) {
            reversed[i] = this.data[this.length - 1 - i];
        }
        this.data = reversed;
        return this.data;
    }

}

const arr = new MyArray();
arr.push(10);
arr.push(20);
arr.push(30);
arr.print();         
console.log(arr.pop());    
arr.print();         
arr.delete(0);
arr.print();        
console.log(arr.get(0));   
arr.reverse();
arr.print()
arr.push(100);
arr.push(200);
arr.push(300);
arr.reverse();
arr.print();