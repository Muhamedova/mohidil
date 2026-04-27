document.addEventListener('DOMContentLoaded', function() {
    const listContainer = document.getElementById('front-marshrutlar-list');
    
    if (!listContainer) return;

    const marshrutlar = JSON.parse(localStorage.getItem('marshrutlar')) || [];

    if (marshrutlar.length === 0) {
        listContainer.innerHTML = '<p class="text-center">Hozircha marshrutlar mavjud emas.</p>';
        return;
    }

    listContainer.innerHTML = ''; // Tozalash
    
    marshrutlar.forEach(item => {
        listContainer.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm border-0 p-3" style="border-radius: 20px; transition: 0.3s;">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-3">
                            <h5 class="fw-bold text-dark">${item.yonalish}</h5>
                            <span class="badge bg-primary rounded-pill">Avtobus</span>
                        </div>
                        <p class="text-muted small mb-2">
                            <i class="bi bi-calendar3 me-2"></i>${item.sanaVaqt}
                        </p>
                        <hr class="my-3 opacity-25">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <span class="text-muted small d-block">Narxi:</span>
                                <span class="fs-5 fw-bold text-primary">${item.narx} so'm</span>
                            </div>
                            <button class="btn btn-dark px-4 rounded-pill">Bron qilish</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const listContainer = document.getElementById('front-marshrutlar-list');
    if (!listContainer) return;

    const marshrutlar = JSON.parse(localStorage.getItem('marshrutlar')) || [];

    if (marshrutlar.length === 0) {
        listContainer.innerHTML = '<p class="text-center w-100">Hozircha marshrutlar mavjud emas.</p>';
        return;
    }

    listContainer.innerHTML = ''; 
    
    marshrutlar.forEach(item => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm border-0 p-3" style="border-radius: 20px;">
                    <div class="card-body">
                        <h5 class="fw-bold text-dark">${item.yonalish}</h5>
                        <p class="text-muted small"><i class="bi bi-calendar3 me-2"></i>${item.sanaVaqt}</p>
                        <hr class="my-3 opacity-25">
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="fs-5 fw-bold text-primary">${item.narx} so'm</span>
                            <button class="btn btn-dark px-4 rounded-pill" 
                                    data-bs-toggle="modal" 
                                    data-bs-target="#bronModal">
                                Bron qilish
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        listContainer.innerHTML += card;
    });
});