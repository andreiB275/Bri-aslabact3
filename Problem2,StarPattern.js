function showStars(rows) {
    for (let i = 1; i <= rows; i++) {
        let stars = '';
        for (let j = 1; j <= i; j++) {
            stars += '*';
        }
        console.log(stars);
    }
}

const base_number = 1;
const rows = base_number + 2;
showStars(rows);
