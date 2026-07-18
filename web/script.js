function generate() {

    const rooms = parseInt(document.getElementById("rooms").value);
    const branches = parseInt(document.getElementById("branches").value);
    const rows = parseInt(document.getElementById("rows").value);
    const cols = parseInt(document.getElementById("cols").value);

    let branchDiv = document.getElementById("branchInputs");
    let output = document.getElementById("output");

    /* =========================
       STEP 1: Create Branch Inputs
       ========================= */
    if (branchDiv.children.length === 0) {
        branchDiv.innerHTML = "";

        for (let i = 1; i <= branches; i++) {
            branchDiv.innerHTML += `
                <label>Branch ${i} Name:</label>
                <input type="text" id="b${i}Name" placeholder="Eg: CSE"><br>

                <label>Roll From:</label>
                <input type="number" id="b${i}From">
                <label>To:</label>
                <input type="number" id="b${i}To"><br><br>
            `;
        }

        output.innerHTML = "✔ Enter branch names & roll ranges, then click Generate Seating again";
        return;
    }

    /* =========================
       STEP 2: Store students branch-wise
       ========================= */
    let branchStudents = [];

    for (let i = 1; i <= branches; i++) {
        let name = document.getElementById(`b${i}Name`).value || `B${i}`;
        let from = parseInt(document.getElementById(`b${i}From`).value);
        let to = parseInt(document.getElementById(`b${i}To`).value);

        let list = [];
        for (let r = from; r <= to; r++) {
            list.push(`${name}-${r}`);
        }
        branchStudents.push(list);
    }

    /* =========================
       STEP 3: CREATE ONE COMMON STUDENT QUEUE
       ========================= */
    let studentQueue = [];
    branchStudents.forEach(branch => {
        studentQueue = studentQueue.concat(branch);
    });

    output.innerHTML = "";

    const capacityPerRoom = rows * cols * 2;
    const totalCapacity = rooms * capacityPerRoom;

    if (studentQueue.length > totalCapacity) {
        alert("⚠️ Warning: Students exceed total seating capacity!");
    }

    /* =========================
       STEP 4: ROOM-WISE SEATING WITH OVERFLOW
       ========================= */
    for (let room = 1; room <= rooms; room++) {

        if (studentQueue.length === 0) break; // no students left

        let roomHTML = `
            <div class="room">
                <h2>Room ${room}</h2>
                <div class="icons">
                    <span>🚪 Door</span>
                    <span>🧑‍🏫 Board</span>
                </div>
                <table border="1">
        `;

        for (let i = 0; i < rows; i++) {
            roomHTML += "<tr>";

            for (let j = 0; j < cols; j++) {

                if (studentQueue.length === 0) {
                    roomHTML += "<td></td>";
                    continue;
                }

                let s1 = studentQueue.shift() || "";
                let s2 = "";

                // try to avoid same branch on same bench
                if (studentQueue.length > 0) {
                    let s1Branch = s1.split("-")[0];

                    if (studentQueue[0].split("-")[0] !== s1Branch) {
                        s2 = studentQueue.shift();
                    } else {
                        let index = studentQueue.findIndex(
                            s => s.split("-")[0] !== s1Branch
                        );
                        if (index !== -1) {
                            s2 = studentQueue.splice(index, 1)[0];
                        }
                    }
                }

                roomHTML += `<td>${s1}<br>${s2}</td>`;
            }

            roomHTML += "</tr>";
        }

        roomHTML += "</table></div><br>";
        output.innerHTML += roomHTML;
    }
}

/* =========================
   PDF Download
   ========================= */
function printPDF() {
    if (!document.getElementById("output").innerHTML.trim()) {
        alert("Please generate seating first!");
        return;
    }
    window.print();
}
