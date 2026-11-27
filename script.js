document.addEventListener("DOMContentLoaded", function () {
    let btnKiemTra = document.getElementById("btn-kiem-tra");
    let inputNam = document.getElementById("nhap-nam");
    let divKetQua = document.getElementById("ket-qua");


    function kiemTraNamNhuan() {
        let nam = parseInt(inputNam.value);


        if (isNaN(nam) || nam <= 0) {
            divKetQua.className = "ket-qua-loi";
            divKetQua.innerHTML = "<b>Vui lòng nhập một số năm hợp lệ (lớn hơn 0)!</b>";
            return;
        }

        let laNamNhuan = false;

        if ((nam % 4 === 0 && nam % 100 !== 0) || (nam % 400 === 0)) {
            laNamNhuan = true;
        }

        if (laNamNhuan) {
            divKetQua.className = "ket-qua-nhuan";
            divKetQua.innerHTML = `
                <b>Năm ${nam} là NĂM NHUẬN!</b><br>
                Tháng 2 năm ${nam} có <b>29 ngày</b> (năm có 366 ngày).
            `;
        } else {
            divKetQua.className = "ket-qua-khong-nhuan";
            divKetQua.innerHTML = `
                <b>Năm ${nam} là NĂM KHÔNG NHUẬN.</b><br>
                Tháng 2 năm ${nam} có <b>28 ngày</b> (năm có 365 ngày).
            `;
        }
    }

    btnKiemTra.addEventListener("click", kiemTraNamNhuan);

    inputNam.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            kiemTraNamNhuan();
        }
    });
});