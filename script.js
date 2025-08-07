
function calculate() {
    const birthdateInput = document.getElementById('birthdate').value;
    const birthhourInput = parseInt(document.getElementById('birthhour').value);
    const gender = document.getElementById('gender').value;
    const yearBuild = parseInt(document.getElementById('yearBuild').value);
    const houseDir = document.getElementById('houseDirection').value;

    const badFactors = {
        deadEnd: document.getElementById('deadEnd')?.checked || false,
        roadAtSide: document.getElementById('roadAtSide')?.checked || false,
        nearGraveyard: document.getElementById('nearGraveyard')?.checked || false,
        nearHospital: document.getElementById('nearHospital')?.checked || false,
        nearTemple: document.getElementById('nearTemple')?.checked || false,
        underFlyover: document.getElementById('underFlyover')?.checked || false,
        houseLowerThanRoad: document.getElementById('houseLowerThanRoad')?.checked || false,
        oppositeBuilding: document.getElementById('oppositeBuilding')?.checked || false,
        blockedFront: document.getElementById('blockedFront')?.checked || false,
        columnOrTreeInFront: document.getElementById('columnOrTreeInFront')?.checked || false
    };

    if (!birthdateInput || isNaN(birthhourInput) || isNaN(yearBuild)) {
        alert("Vui lòng nhập đầy đủ ngày sinh, giờ sinh và năm xây nhà.");
        return;
    }

    const birthDate = new Date(birthdateInput);
    const birthYear = birthDate.getFullYear();
    const stems = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
    const branches = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
    const stem = stems[(birthYear - 4) % 10];
    const branch = branches[(birthYear - 4) % 12];
    const canChi = stem + ' ' + branch;

    let element = '';
    if (['Giáp','Ất'].includes(stem)) element = 'Mộc';
    else if (['Bính','Đinh'].includes(stem)) element = 'Hỏa';
    else if (['Mậu','Kỷ'].includes(stem)) element = 'Thổ';
    else if (['Canh','Tân'].includes(stem)) element = 'Kim';
    else if (['Nhâm','Quý'].includes(stem)) element = 'Thủy';

    let lastTwo = birthYear % 100;
    let a = Math.floor(lastTwo / 10) + (lastTwo % 10);
    if (a > 9) a = Math.floor(a / 10) + (a % 10);

    let K;
    if (birthYear < 2000) K = gender === 'nam' ? 10 - a : 5 + a;
    else K = gender === 'nam' ? 9 - a : 6 + a;
    if (K > 9) K = Math.floor(K / 10) + (K % 10);

    const kuaMap = {1:'Khảm',2:'Khôn',3:'Chấn',4:'Tốn',6:'Càn',7:'Đoài',8:'Cấn',9:'Ly'};
    const kua = K === 5 ? (gender === 'nam' ? 'Khôn' : 'Cấn') : kuaMap[K];
    const quaiMenh = kua + ' Mệnh';

    const age = yearBuild - birthYear + 1;

    const resultArea = document.getElementById('result');
    let result = `<h2>Kết quả tra cứu phong thủy</h2>`;
    result += `<p><strong>Can Chi:</strong> ${canChi}</p>`;
    result += `<p><strong>Mệnh:</strong> ${element}</p>`;
    result += `<p><strong>Quái mệnh:</strong> ${quaiMenh}</p>`;
    result += `<p><strong>Tuổi xây nhà:</strong> ${age}</p>`;

    result += `<h3>Các yếu tố phong thủy xấu đã chọn:</h3><ul>`;
    let warnings = 0;

    for (const key in badFactors) {
        if (badFactors[key]) {
            warnings++;
            let label = '';
            let solution = '';
            switch(key) {
                case 'deadEnd':
                    label = 'Nhà cuối hẻm cụt';
                    solution = 'Mở thêm cửa thoáng hoặc giếng trời, tạo lối thoát khí để lưu thông khí tốt.';
                    break;
                case 'roadAtSide':
                    label = 'Đường đâm vào hông nhà';
                    solution = 'Trồng cây hoặc xây tường chắn bên sườn nhà để chắn sát khí.';
                    break;
                case 'nearGraveyard':
                    label = 'Gần nghĩa địa';
                    solution = 'Tăng cường ánh sáng, treo gương bát quái hoặc đặt vật phẩm phong thủy như hồ lô, kỳ lân.';
                    break;
                case 'nearHospital':
                    label = 'Gần bệnh viện';
                    solution = 'Giữ nhà sáng sủa, đặt chuông gió hoặc cây xanh để hóa giải khí âm.';
                    break;
                case 'nearTemple':
                    label = 'Gần chùa, miếu';
                    solution = 'Đóng cửa sổ hướng ra chùa, treo gương hoặc hồ lô để trung hòa.';
                    break;
                case 'underFlyover':
                    label = 'Nhà gần cầu vượt, đường trên cao';
                    solution = 'Dùng vật liệu hành Thủy (xanh nước, đen) hóa giải, trồng cây chắn cầu, cách âm tốt.';
                    break;
                case 'houseLowerThanRoad':
                    label = 'Nhà thấp hơn mặt đường';
                    solution = 'Xây bậc tam cấp, tôn nền nhà cao để tăng dương khí.';
                    break;
                case 'oppositeBuilding':
                    label = 'Đối diện tòa nhà lớn/cao tầng';
                    solution = 'Treo gương cầu lồi, trồng cây tán rộng trước cửa để phân tán sát khí.';
                    break;
                case 'blockedFront':
                    label = 'Mặt tiền bị che khuất';
                    solution = 'Tăng đèn chiếu sáng, dùng màu sơn sáng, treo gương để thu hút ánh sáng.';
                    break;
                case 'columnOrTreeInFront':
                    label = 'Trước nhà có cột điện/cây lớn';
                    solution = 'Đặt bồn nước hoặc hòn non bộ để hóa giải, treo gương bát quái.';
                    break;
            }
            result += `<li><strong>${label}:</strong> ${solution}</li>`;
        }
    }
    result += `</ul>`;
    if (warnings === 0) result += `<p>Không có yếu tố phong thủy xấu nào được chọn.</p>`;
    resultArea.innerHTML = result;
}
