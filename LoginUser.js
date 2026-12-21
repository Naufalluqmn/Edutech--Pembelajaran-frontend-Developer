document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');

    const namaInput = document.getElementById('nama');
    const nimInput = document.getElementById('nim');
    const agamaInput = document.getElementById('agama');
    const alamatInput = document.getElementById('alamat');
    const teleponInput = document.getElementById('telepon');

    const namaError = document.getElementById('namaError');
    const nimError = document.getElementById('nimError');
    const agamaError = document.getElementById('agamaError');
    const alamatError = document.getElementById('alamatError');
    const teleponError = document.getElementById('teleponError');

    const validateForm = () => {
        let isValid = true;

        namaError.textContent = '';
        nimError.textContent = '';
        agamaError.textContent = '';
        alamatError.textContent = '';
        teleponError.textContent = '';

        const namaValue = namaInput.value.trim();
        if (namaValue === '') {
            namaError.textContent = 'Nama wajib diisi.';
            isValid = false;
        } else if (!/^[a-zA-Z\s]+$/.test(namaValue)) {
            namaError.textContent = 'Nama hanya boleh berisi huruf.';
            isValid = false;
        }

        const nimValue = nimInput.value.trim();
        if (nimValue === '') {
            nimError.textContent = 'NIM wajib diisi.';
            isValid = false;
        } else if (!/^[a-zA-Z]\d{11}$/.test(nimValue)) {
            nimError.textContent = 'NIM harus diawali 1 huruf dan dilanjutkan dengan 11 digit angka.';
            isValid = false;
        }

        const agamaValue = agamaInput.value.trim();
        if (agamaValue === '') {
            agamaError.textContent = 'Agama wajib dipilih.';
            isValid = false;
        }

        const alamatValue = alamatInput.value.trim();
        if (alamatValue === '') {
            alamatError.textContent = 'Alamat wajib diisi.';
            isValid = false;
        }

        const teleponValue = teleponInput.value.trim();
        if (teleponValue === '') {
            teleponError.textContent = 'Nomor telepon wajib diisi.';
            isValid = false;
        } else if (!/^\d+$/.test(teleponValue)) {
            teleponError.textContent = 'Nomor telepon hanya boleh berisi angka tanpa spasi.';
            isValid = false;
        }

        return isValid;
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm()) {
            alert('Registrasi Berhasil! Data Anda telah siap untuk diproses.');
            form.reset();
            window.location.href = 'part_of_profil.html';
        }
    });
});