const addBtn = document.querySelector('.btn-primary'); 

if (addBtn) {
    addBtn.addEventListener('click', function (e) {
        e.preventDefault();

        const inputs = document.querySelectorAll('.card input');
        const qayerdan = inputs[0].value.trim();
        const qayerga = inputs[1].value.trim();
        const sana = inputs[2].value;
        const vaqt = inputs[3].value;
        const narxi = inputs[4].value.trim();

        if (qayerdan && qayerga && sana && narxi) {
            const yangiMarshrut = {
                id: Date.now(),
                yonalish: `${qayerdan} → ${qayerga}`,
                sanaVaqt: `${sana} | ${vaqt}`,
                narx: narxi
            };

            let marshrutlar = JSON.parse(localStorage.getItem('marshrutlar')) || [];
            marshrutlar.push(yangiMarshrut);

            // Saqlash
            localStorage.setItem('marshrutlar', JSON.stringify(marshrutlar));

            alert("Marshrut muvaffaqiyatli qo'shildi!");
            
            inputs.forEach(input => input.value = '');
            
            renderTable();
        } else {
            alert("Iltimos, barcha maydonlarni to'ldiring!");
        }
    });
}

function renderTable() {
    const tableBody = document.querySelector('table tbody');
    if (!tableBody) return;

    const marshrutlar = JSON.parse(localStorage.getItem('marshrutlar')) || [];
    tableBody.innerHTML = '';

    marshrutlar.forEach((item) => {
        tableBody.innerHTML += `
            <tr>
                <td class="py-3">${item.yonalish}</td>
                <td class="py-3">${item.sanaVaqt}</td>
                <td class="py-3">${item.narx} so'm</td>
                <td class="py-3">
                    <button class="btn btn-danger btn-sm" onclick="deleteMarshrut(${item.id})">O'chirish</button>
                </td>
            </tr>
        `;
    });
}

window.deleteMarshrut = function(id) {
    let marshrutlar = JSON.parse(localStorage.getItem('marshrutlar')) || [];
    marshrutlar = marshrutlar.filter(m => m.id !== id);
    localStorage.setItem('marshrutlar', JSON.stringify(marshrutlar));
    renderTable();
};

document.addEventListener('DOMContentLoaded', renderTable);