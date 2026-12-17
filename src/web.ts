// ==========================================
// CINEMA SEAT MANAGER
// 4Geeks Academy - TypeScript Project
// ==========================================

// Cinema dimensions
const ROWS: number = 8;
const COLUMNS: number = 10;


// ==========================================
// 1. CREATE SEATING MATRIX
// ==========================================

// Creates an 8x10 matrix.
// 0 = Available seat
// 1 = Occupied seat

function createSeatingMatrix(): number[][] {

    const seats: number[][] = [];

    for (let row = 0; row < ROWS; row++) {

        const currentRow: number[] = [];

        for (let col = 0; col < COLUMNS; col++) {
            currentRow.push(0);
        }

        seats.push(currentRow);
    }

    return seats;
}


// ==========================================
// 2. PRINT SEATING
// ==========================================

// Displays the cinema seating chart.
// L = Available
// X = Occupied

function printSeating(seats: number[][]): void {

    console.log("\n========== CINEMA SEATING ==========");

    console.log("    1  2  3  4  5  6  7  8  9 10");

    for (let row = 0; row < seats.length; row++) {

        let rowDisplay: string =
            `${String(row + 1).padStart(2, " ")}  `;

        for (let col = 0; col < seats[row].length; col++) {

            if (seats[row][col] === 1) {
                rowDisplay += "X  ";
            } else {
                rowDisplay += "L  ";
            }
        }

        console.log(rowDisplay);
    }

    console.log("\nLegend:");
    console.log("L = Available Seat");
    console.log("X = Occupied Seat");
}


// ==========================================
// 3. RESERVE SEAT
// ==========================================

// Reserves a seat using row and column numbers.
// Converts 1-based input into 0-based array indices.
// Validates the position and checks availability.

function reserveSeat(
    seats: number[][],
    row: number,
    col: number
): string {

    // Validate row and column numbers
    if (
        !Number.isInteger(row) ||
        !Number.isInteger(col) ||
        row < 1 ||
        row > seats.length ||
        col < 1 ||
        col > (seats[row - 1]?.length ?? 0)
    ) {
        return "Error: Invalid seat position.";
    }

    // Convert to array indices
    const rowIndex: number = row - 1;
    const colIndex: number = col - 1;

    // Check if the seat is already occupied
    if (seats[rowIndex][colIndex] === 1) {

        return `Seat ${row}-${col} is already occupied.`;
    }

    // Reserve the seat
    seats[rowIndex][colIndex] = 1;

    return `Reservation confirmed: Row ${row}, Seat ${col}.`;
}


// ==========================================
// 4. COUNT SEATS
// ==========================================

// Counts occupied and available seats.
// Returns [occupied, available].

function countSeats(seats: number[][]): number[] {

    let occupied: number = 0;
    let available: number = 0;

    for (let row = 0; row < seats.length; row++) {

        for (let col = 0; col < seats[row].length; col++) {

            if (seats[row][col] === 1) {
                occupied++;
            } else if (seats[row][col] === 0) {
                available++;
            }
        }
    }

    return [occupied, available];
}


// ==========================================
// 5. FIND ADJACENT SEATS
// ==========================================

// Finds the first two horizontally adjacent
// available seats in the same row.
//
// Returns [row, firstSeat, secondSeat].
// Returns null if no pair is available.

function findAdjacentSeats(
    seats: number[][]
): number[] | null {

    for (let row = 0; row < seats.length; row++) {

        for (
            let col = 0;
            col < seats[row].length - 1;
            col++
        ) {

            if (
                seats[row][col] === 0 &&
                seats[row][col + 1] === 0
            ) {

                return [
                    row + 1,
                    col + 1,
                    col + 2
                ];
            }
        }
    }

    return null;
}


// ==========================================
// 6. DEMO FUNCTION
// ==========================================

// Demonstrates the cinema seat manager.
// Tests reservations, statistics,
// adjacent seats, and edge cases.

function demo(): void {

    console.log("==================================");
    console.log("      CINEMA SEAT MANAGER");
    console.log("==================================");


    // --------------------------------------
    // TEST 1: EMPTY CINEMA
    // --------------------------------------

    console.log("\nTEST 1: EMPTY CINEMA");

    const cinema: number[][] = createSeatingMatrix();

    printSeating(cinema);

    let counts: number[] = countSeats(cinema);

    console.log("\nOccupied Seats:", counts[0]);
    console.log("Available Seats:", counts[1]);


    // --------------------------------------
    // TEST 2: RESERVE SEATS
    // --------------------------------------

    console.log("\nTEST 2: RESERVE SEATS");

    console.log(reserveSeat(cinema, 1, 1));
    console.log(reserveSeat(cinema, 1, 2));
    console.log(reserveSeat(cinema, 3, 5));
    console.log(reserveSeat(cinema, 5, 7));

    printSeating(cinema);

    counts = countSeats(cinema);

    console.log("\nOccupied Seats:", counts[0]);
    console.log("Available Seats:", counts[1]);


    // --------------------------------------
    // TEST 3: DUPLICATE RESERVATION
    // --------------------------------------

    console.log("\nTEST 3: DUPLICATE RESERVATION");

    console.log(reserveSeat(cinema, 1, 1));


    // --------------------------------------
    // TEST 4: INVALID RESERVATION
    // --------------------------------------

    console.log("\nTEST 4: INVALID RESERVATION");

    console.log(reserveSeat(cinema, 10, 15));
    console.log(reserveSeat(cinema, 0, 5));
    console.log(reserveSeat(cinema, 2, 11));


    // --------------------------------------
    // TEST 5: FIND ADJACENT SEATS
    // --------------------------------------

    console.log("\nTEST 5: FIND ADJACENT SEATS");

    const adjacent: number[] | null =
        findAdjacentSeats(cinema);

    if (adjacent !== null) {

        console.log(
            `Adjacent seats found: Row ${adjacent[0]}, ` +
            `Seats ${adjacent[1]} and ${adjacent[2]}`
        );

    } else {

        console.log("No adjacent seats available.");
    }


    // --------------------------------------
    // TEST 6: NEARLY FULL CINEMA
    // --------------------------------------

    console.log("\nTEST 6: NEARLY FULL CINEMA");

    const nearlyFull: number[][] =
        createSeatingMatrix();

    // Occupy every seat
    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLUMNS; col++) {

            nearlyFull[row][col] = 1;
        }
    }

    // Leave scattered individual seats available
    nearlyFull[0][0] = 0;
    nearlyFull[2][4] = 0;
    nearlyFull[4][6] = 0;

    printSeating(nearlyFull);

    counts = countSeats(nearlyFull);

    console.log("\nOccupied Seats:", counts[0]);
    console.log("Available Seats:", counts[1]);

    const nearlyFullAdjacent: number[] | null =
        findAdjacentSeats(nearlyFull);

    if (nearlyFullAdjacent !== null) {

        console.log(
            `Adjacent seats found: Row ${nearlyFullAdjacent[0]}, ` +
            `Seats ${nearlyFullAdjacent[1]} and ${nearlyFullAdjacent[2]}`
        );

    } else {

        console.log("No adjacent seats available.");
    }


    // --------------------------------------
    // TEST 7: FULL CINEMA
    // --------------------------------------

    console.log("\nTEST 7: FULL CINEMA");

    const fullCinema: number[][] =
        createSeatingMatrix();

    // Occupy all seats
    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLUMNS; col++) {

            fullCinema[row][col] = 1;
        }
    }

    printSeating(fullCinema);

    counts = countSeats(fullCinema);

    console.log("\nOccupied Seats:", counts[0]);
    console.log("Available Seats:", counts[1]);

    const fullAdjacent: number[] | null =
        findAdjacentSeats(fullCinema);

    if (fullAdjacent !== null) {

        console.log(
            `Adjacent seats found: Row ${fullAdjacent[0]}, ` +
            `Seats ${fullAdjacent[1]} and ${fullAdjacent[2]}`
        );

    } else {

        console.log("No adjacent seats available.");
    }


    console.log("\n==================================");
    console.log("      ALL TESTS COMPLETED");
    console.log("==================================");
}


// ==========================================
// START PROGRAM
// ==========================================

demo();