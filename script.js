class Node {
  constructor(value = null) {
    this.value = value;
    this.nextNode = null;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
    const newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    current.nextNode = newNode;
  }

  prepend(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
    } else {
      newNode.nextNode = this.head;
      this.head = newNode;
    }
  }

  size() {
    if (this.head === null) {
      return;
    } else {
      let current = this.head;
      let count = 0;
      while (current !== null) {
        current = current.nextNode;
        count++;
      }
      return count;
    }
  }

  headNode() {
    if (!this.head) {
      return undefined;
    } else {
      return this.head.value;
    }
  }

  tailNode() {
    if (!this.head) {
      return undefined;
    }
    let current = this.head;
    while (current !== null) {
      current = current.nextNode;
    }
    return current;
  }

  atIndex(index) {
    if (index < 0 || index >= this.size()) {
      return undefined;
    }

    let current = this.head;
    let counter = 0;
    while (counter < index) {
      current = current.nextNode;
      counter++;
    }
    return current.value;
  }

  pop() {
    if (!this.head) {
      return undefined;
    } else {
      let removedNode = this.head;
      let newHead = removedNode.nextNode;
      this.head = newHead;
      removedNode.nextNode = null;
      return removedNode.value;
    }
  }

  containsValue(value) {
    if (this.head === null) {
      return undefined;
    } else {
      let current = this.head;
      while (current.nextNode !== null) {
        current = current.nextNode;
        if (current.value === value) {
          return true;
        }
      }
      return false;
    }
  }

  findIndex(value) {
    if (this.head === null) {
      return undefined;
    } else {
      let current = this.head;
      let index = 0;
      while (current !== null) {
        current = current.nextNode;
        index++;
        if (current.value === value) {
          return index;
        }
      }
      return -1;
    }
  }

  turnToString() {
    if (this.head === null) {
      return undefined;
    }

    let current = this.head;
    const list = [];

    while (current !== null) {
      let listItem = "(" + current.value + ")";
      list.push(listItem);
      current = current.nextNode;
    }
    list.push("null");
    return list.join(" -> ").toString();
  }

  insertAt(index, ...values) {
    if (this.head === null) {
      return undefined;
    }
    if (index < 0 || index >= this.size()) {
      throw new RangeError("Out of Range");
    }

    let counter = 0;
    let current = this.head;
    let headNode = null;
    let prevNode = null;

    for (const value of values) {
      let nodeItem = new Node(value);
      if (prevNode === null) {
        headNode = nodeItem;
      } else {
        prevNode.nextNode = nodeItem;
      }
      prevNode = nodeItem;
    }

    if (index === 0) {
      this.head = headNode;
      prevNode.nextNode = current;
      return;
    }

    while (current !== null && counter !== index - 1) {
      counter++;
      current = current.nextNode;
    }
    prevNode.nextNode = current.nextNode;
    current.nextNode = headNode;
  }

  removeAt(index) {
    if (!this.head) {
      return undefined;
    }

    if (index < 0 || index >= this.size()) {
      throw new RangeError("Out of Range");
    }

    let current = this.head;
    let counter = 0;

    if (index === 0) {
      this.head = current.nextNode;
      return;
    }

    while (current !== null && counter !== index - 1) {
      counter++;
      current = current.nextNode;
    }
    current.nextNode = current.nextNode.nextNode;
  }
}
