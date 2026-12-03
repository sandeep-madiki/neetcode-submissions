class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        if (nums1.length > nums2.length){
            [nums1, nums2] = [nums2, nums1]
        }

        const m = nums1.length
        const n = nums2.length

        const half = Math.ceil((m + n) / 2)

        let low = 0
        let high = m

        while (low <= high){
            const partition1 = Math.floor((low + high) / 2)
            const partition2 = half - partition1

            const left1 = partition1 === 0 ? -Infinity : nums1[partition1 - 1]
            const right1 = partition1 === m ? Infinity : nums1[partition1]

            const left2 = partition2 === 0 ? -Infinity : nums2[partition2 - 1]
            const right2 = partition2 === n ? Infinity : nums2[partition2]

            if (left1 <= right2 && left2 <= right1){
                if ((m + n) % 2 !== 0){
                    return Math.max(left1, left2)
                }
                return (
                    Math.max(left1, left2) + Math.min(right1, right2)
                ) / 2
            } else if (left1 > right2){
                high = partition1 - 1
            } else {
                low = partition1 + 1
            }
        }
    }
}
