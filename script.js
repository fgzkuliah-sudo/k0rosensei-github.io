// 1. Hitung umur otomatis
const tglLahir = new Date("2008-04-19");

function hitungUmur(tgl) {
  const kini = new Date();
  let umur = kini.getFullYear() - tgl.getFullYear();
  const ulangTahun = new Date(kini.getFullYear(), tgl.getMonth(), tgl.getDate());
  if (kini < ulangTahun) {
    umur = umur - 1;
  }
  return umur;
}

document.getElementById("umur").textContent = hitungUmur(tglLahir) + " tahun";

// 2. Mode gelap
const tombolMode = document.getElementById("tombolMode");

tombolMode.addEventListener("click", function () {
  document.body.classList.toggle("gelap");

  if (document.body.classList.contains("gelap")) {
    tombolMode.textContent = "Mode Terang";
  } else {
    tombolMode.textContent = "Mode Gelap";
  }
});

// 3. Jam dan tanggal hari ini
function tampilkanJam() {
  const sekarang = new Date();
  document.getElementById("jam").textContent = sekarang.toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "medium"
  });
}

tampilkanJam();
setInterval(tampilkanJam, 1000);

// 4. Tombol kembali ke atas
const keAtas = document.getElementById("keAtas");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    keAtas.style.display = "block";
  } else {
    keAtas.style.display = "none";
  }
});

keAtas.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 5. Daftar keahlian dari array
const keahlian = [
  { nama: "HTML", persen: 40 },
  { nama: "CSS", persen: 30 },
  { nama: "JavaScript", persen: 20 },
  { nama: "Jaringan", persen: 30 }
];

const daftar = document.getElementById("daftarKeahlian");

for (const item of keahlian) {
  const li = document.createElement("li");
  li.textContent = item.nama + ": " + item.persen + "%";
  daftar.appendChild(li);
}

// 6. Accordion pendidikan
const semuaJudul = document.querySelectorAll(".judul");

for (const judul of semuaJudul) {
  judul.addEventListener("click", function () {
    judul.nextElementSibling.classList.toggle("buka");
  });
}

// 7. Validasi form Hubungi Saya
const formKontak = document.getElementById("formKontak");
const infoForm = document.getElementById("infoForm");

formKontak.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const subjek = document.getElementById("subjek").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nama === "" || email === "" || subjek === "" || pesan === "") {
    infoForm.textContent = "Semua kolom wajib diisi.";
    infoForm.style.color = "red";
  } else if (!polaEmail.test(email)) {
    infoForm.textContent = "Format email belum benar.";
    infoForm.style.color = "red";
  } else {
    infoForm.textContent = "Terima kasih, " + nama + ". Data sudah benar.";
    infoForm.style.color = "green";
    formKontak.reset();
  }
});