// =========================================
// Website Monitoring Suhu
// Script Final
// =========================================

const API_URL = "/data";

let historyData = [];
let chart = null;

// =========================================
// Ambil Data Dari Flask
// =========================================

async function loadData() {

    try {

        const response = await fetch(API_URL);

        const data = await response.json();

        // Simpan data ke riwayat

        historyData.push(data);

        // Maksimal 20 data

        if (historyData.length > 20) {

            historyData.shift();

        }

        //-----------------------------------
        // CARD SUHU
        //-----------------------------------

        document.getElementById("temperature").innerHTML =
            data.suhu + " °C";

        document.getElementById("humidity").innerHTML =
            data.kelembapan + " %";

        //-----------------------------------
        // STATUS
        //-----------------------------------

        let status = "🟢 NORMAL";

        if (data.suhu >= 32) {

            status = "🔥 PANAS";

        }

        else if (data.suhu <= 26) {

            status = "❄ DINGIN";

        }

        document.getElementById("status").innerHTML = status;

        //-----------------------------------
        // STATISTIK
        //-----------------------------------

        document.getElementById("totalData").innerHTML =
            historyData.length;

        const suhuList = historyData.map(item => item.suhu);

        document.getElementById("maxTemp").innerHTML =
            Math.max(...suhuList).toFixed(1) + " °C";

        document.getElementById("minTemp").innerHTML =
            Math.min(...suhuList).toFixed(1) + " °C";

        document.getElementById("serverStatus").innerHTML =
            "🟢 Online";

        //-----------------------------------
        // TABEL
        //-----------------------------------

        const tbody = document.getElementById("tableBody");

        tbody.innerHTML = "";

        historyData
            .slice()
            .reverse()
            .forEach(item => {

                tbody.innerHTML += `

                <tr>

                    <td>${item.time}</td>

                    <td>${item.suhu} °C</td>

                    <td>${item.kelembapan} %</td>

                </tr>

                `;

            });

        //-----------------------------------
        // GRAFIK
        //-----------------------------------

        const labels = historyData.map(item => item.time);

        const suhu = historyData.map(item => item.suhu);

        if (chart != null) {

            chart.destroy();

        }

        chart = new Chart(

            document.getElementById("chartSuhu"),

            {

                type: "line",

                data: {

                    labels: labels,

                    datasets: [

                        {

                            label: "Suhu (°C)",

                            data: suhu,

                            borderColor: "#0d6efd",

                            backgroundColor: "rgba(13,110,253,.15)",

                            borderWidth: 3,

                            tension: .4,

                            fill: true,

                            pointRadius: 4,

                            pointHoverRadius: 6

                        }

                    ]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    animation: {

                        duration: 800

                    },

                    plugins: {

                        legend: {

                            display: true

                        }

                    },

                    scales: {

                        y: {

                            beginAtZero: false

                        }

                    }

                }

            }

        );

    }

    catch (err) {

        console.log(err);

        document.getElementById("serverStatus").innerHTML =
            "🔴 Offline";

    }

}

// =========================================
// JAM REALTIME
// =========================================

function updateClock() {

    const now = new Date();

    document.getElementById("jam").innerHTML =
        now.toLocaleTimeString("id-ID");

    document.getElementById("tanggal").innerHTML =
        now.toLocaleDateString("id-ID", {

            weekday: "long",

            day: "numeric",

            month: "long",

            year: "numeric"

        });

}

// =========================================
// START
// =========================================

loadData();

setInterval(loadData, 3000);

updateClock();

setInterval(updateClock, 1000);