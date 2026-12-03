class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let map = position
            .map((p, i) => ([p, speed[i]]))
            .sort((a, b) => a[0] - b[0])
            .map(([p, s]) => (target - p) / s);

        let lastCvt = undefined;
        let fleet = 0

        while (map.length > 0) {
            let cvt = map.pop();

            if (lastCvt === undefined) {
                lastCvt = cvt;
                continue;
            }

            if (cvt > lastCvt) {
                fleet++;
                lastCvt = cvt;
            }
        }

        fleet ++
        return fleet
    }
}
