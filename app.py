from flask import Flask, jsonify, render_template
from flask_cors import CORS
import random
from datetime import datetime

app = Flask(__name__)
CORS(app)

# ==========================================
# SENSOR VIRTUAL
# ==========================================

virtual_sensor = {
    "suhu": 28.0,
    "kelembapan": 70.0
}

# ==========================================
# HALAMAN UTAMA
# ==========================================

@app.route("/")
def home():
    return render_template("index.html")

# ==========================================
# API SENSOR VIRTUAL
# ==========================================

@app.route("/data")
def data():

    # Perubahan suhu secara perlahan
    virtual_sensor["suhu"] += random.uniform(-0.3, 0.4)

    # Perubahan kelembapan secara perlahan
    virtual_sensor["kelembapan"] += random.uniform(-0.8, 0.8)

    # Membatasi nilai suhu
    virtual_sensor["suhu"] = max(25, min(35, virtual_sensor["suhu"]))

    # Membatasi nilai kelembapan
    virtual_sensor["kelembapan"] = max(60, min(85, virtual_sensor["kelembapan"]))

    return jsonify({
        "time": datetime.now().strftime("%H:%M:%S"),
        "suhu": round(virtual_sensor["suhu"], 1),
        "kelembapan": round(virtual_sensor["kelembapan"], 1)
    })

# ==========================================
# MENJALANKAN FLASK
# ==========================================

if __name__ == "__main__":

    print("=" * 50)
    print(" WEBSITE MONITORING SUHU")
    print("=" * 50)
    print("Sensor Virtual Aktif")
    print("Alamat Website : http://127.0.0.1:5000")
    print("=" * 50)

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )
    if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))

    app.run(
        host="0.0.0.0",
        port=port,
        debug=False
    )