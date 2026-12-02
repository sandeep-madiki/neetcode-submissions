class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        if (this.keyStore.has(key)){
            const exVal = this.keyStore.get(key)
            this.keyStore.set(key, [...exVal, [timestamp, value]])
        } else {
            this.keyStore.set(key, [[timestamp, value]])
        } 
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        let result = ''
        const items = this.keyStore.get(key)
        if (!items || items.length === 0){
            return result
        }

        let left = 0
        let right = items.length - 1

        while(left <= right){
            const mid = Math.floor((left + right) / 2)
            if (items[mid][0] <= timestamp){
                result = items[mid][1]
                left = mid + 1
            } else {
                right = mid -1
            }
        }
        return result
    }
}
