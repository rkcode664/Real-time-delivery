class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let current = this.root;
    for (let i = 0; i < word.length; i++) {
      let char = word[i].toLowerCase();
      if (!current.children[char]) {
        current.children[char] = new TrieNode();
      }
      current = current.children[char];
    }
    current.isEndOfWord = true;
  }

  search(prefix) {
    let current = this.root;
    for (let i = 0; i < prefix.length; i++) {
      let char = prefix[i].toLowerCase();
      if (!current.children[char]) {
        return [];
      }
      current = current.children[char];
    }
    return this._findAllWords(current, prefix);
  }

  _findAllWords(node, prefix) {
    let words = [];
    if (node.isEndOfWord) {
      words.push(prefix);
    }
    for (let char in node.children) {
      words = words.concat(this._findAllWords(node.children[char], prefix + char));
    }
    return words;
  }
}

export default Trie;
