// Danh mục môn và chương. Thứ tự và cách gộp nhóm theo khung chương trình ngành Y khoa của các trường.
export const NHOM = [["Y học cơ sở", ["gp", "mp", "sl", "hs", "slb", "vs", "kst", "gpb", "dl", "cdha"]],
  ["Lâm sàng", ["noi", "ngoai", "san", "nhi"]],
  ["Chuyên khoa", ["tn", "lao", "tk", "tt", "dal", "mat", "tmh", "rhm", "ut", "yhct", "phcn", "hscc"]],
  ["Dự phòng, cộng đồng", ["dt", "dd"]]];
const TEN = {"gp": "Giải phẫu", "sl": "Sinh lý", "dl": "Dược lý", "hs": "Hóa sinh", "noi": "Nội", "ngoai": "Ngoại", "san": "Sản", "nhi": "Nhi", "mp": "Mô phôi", "gpb": "Giải phẫu bệnh", "slb": "Sinh lý bệnh, miễn dịch", "vs": "Vi sinh", "kst": "Ký sinh trùng", "cdha": "Chẩn đoán hình ảnh", "tn": "Truyền nhiễm", "lao": "Lao và bệnh phổi", "tk": "Thần kinh", "tt": "Tâm thần", "dal": "Da liễu", "mat": "Mắt", "tmh": "Tai mũi họng", "rhm": "Răng hàm mặt", "ut": "Ung thư", "yhct": "Y học cổ truyền", "phcn": "Phục hồi chức năng", "hscc": "Gây mê, hồi sức cấp cứu", "dt": "Dịch tễ, y tế công cộng", "dd": "Dinh dưỡng, an toàn thực phẩm"};
export const MON = Object.fromEntries(NHOM.flatMap(n => n[1]).map(k => [k, TEN[k]]));
export const CH = {
  gp: {"tren": "Chi trên", "duoi": "Chi dưới", "nguc": "Ngực", "bung": "Bụng, chậu", "dau": "Đầu mặt cổ", "tw": "Thần kinh trung ương"},
  sl: {"sl-mau": "Tế bào và máu", "sl-tim": "Tim mạch", "sl-hohap": "Hô hấp", "sl-tieuhoa": "Tiêu hóa", "sl-than": "Thận", "sl-noitiet": "Nội tiết, sinh sản", "sl-thankinh": "Thần kinh, cơ, giác quan"},
  dl: {"dl-daicuong": "Đại cương", "dl-timmach": "Tim mạch, chuyển hóa", "dl-khangsinh": "Kháng sinh, kháng virus", "dl-thankinh": "Giảm đau, thần kinh, tâm thần", "dl-hohap": "Hô hấp, tiêu hóa", "dl-capcuu": "Cấp cứu, giải độc"},
  hs: {"hs-duong": "Enzym, carbohydrat", "hs-dam": "Protein, hemoglobin", "hs-mo": "Lipid", "hs-gen": "Acid nucleic, vitamin", "hs-noitiet": "Hormon, chuyển hóa", "hs-xn": "Xét nghiệm"},
  noi: {"noi-tim": "Tim mạch", "noi-hohap": "Hô hấp", "noi-tieuhoa": "Tiêu hóa", "noi-noitiet": "Nội tiết, thận", "noi-nhiem": "Truyền nhiễm, huyết học", "noi-thankinh": "Thần kinh, da, tâm thần"},
  ngoai: {"ngoai-bung": "Bụng", "ngoai-chanthuong": "Chấn thương", "ngoai-tietnieu": "Tiết niệu, mạch máu", "ngoai-chung": "Phẫu thuật, chỉnh hình"},
  san: {"san-thaiky": "Thai kỳ", "san-chuyenda": "Chuyển dạ, sau đẻ", "san-phukhoa": "Phụ khoa"},
  nhi: {"nhi-sosinh": "Sơ sinh", "nhi-hohap": "Hô hấp", "nhi-tieuhoa": "Tiêu hóa", "nhi-nhiem": "Truyền nhiễm, cấp cứu", "nhi-khac": "Tim, thận, máu", "nhi-phattrien": "Phát triển, dự phòng"},
  mp: {"mp-mo": "Biểu mô, mô liên kết, mô cơ", "mp-coquan": "Mô học cơ quan", "mp-phoi": "Phôi thai học"},
  gpb: {"gpb-dc": "Tổn thương tế bào, viêm", "gpb-u": "U và ung thư", "gpb-cq": "Bệnh từng cơ quan"},
  slb: {"slb-md": "Miễn dịch", "slb-dc": "Viêm, sốt, nước điện giải", "slb-cq": "Rối loạn cơ quan"},
  vs: {"vs-dc": "Đại cương, kháng sinh đồ", "vs-vk": "Vi khuẩn", "vs-vr": "Virus"},
  kst: {"kst-giun": "Giun sán", "kst-donbao": "Đơn bào, sốt rét", "kst-nam": "Vi nấm, tiết túc"},
  cdha: {"cdha-nguc": "Nguyên lý, ngực", "cdha-bung": "Bụng, tiết niệu", "cdha-xk": "Xương khớp, sọ não"},
  tn: {"tn-vk": "Bệnh do vi khuẩn", "tn-vr": "Bệnh do virus", "tn-ks": "Sốt rét, phòng bệnh"},
  lao: {"lao-dc": "Vi khuẩn, chẩn đoán lao", "lao-phoi": "Các thể lao", "lao-dt": "Điều trị, bệnh phổi khác"},
  tk: {"tk-trieu": "Khám và hội chứng", "tk-mach": "Mạch máu não", "tk-khac": "Động kinh, đau đầu, ngoại biên"},
  tt: {"tt-trieu": "Triệu chứng, khám tâm thần", "tt-loan": "Loạn thần, khí sắc", "tt-loau": "Lo âu, nghiện chất, cấp cứu"},
  dal: {"dal-nhiem": "Nhiễm khuẩn, nấm, virus", "dal-dung": "Dị ứng, tự miễn", "dal-hoalieu": "Bệnh lây qua tình dục, phong"},
  mat: {"mat-truoc": "Mi, kết mạc, giác mạc", "mat-sau": "Thể thủy tinh, glôcôm, đáy mắt", "mat-kx": "Khúc xạ, chấn thương"},
  tmh: {"tmh-tai": "Tai", "tmh-mui": "Mũi xoang", "tmh-hong": "Họng, thanh quản, cấp cứu"},
  rhm: {"rhm-rang": "Răng, tủy răng", "rhm-nc": "Nha chu, niêm mạc", "rhm-hm": "Hàm mặt, nhổ răng", "rhm-ph": "Phục hình, chỉnh nha, dự phòng"},
  ut: {"ut-dc": "Đại cương, tầm soát", "ut-dt": "Điều trị, chăm sóc", "ut-cq": "Ung thư thường gặp"},
  yhct: {"yhct-ly": "Lý luận cơ bản", "yhct-chan": "Tứ chẩn, biện chứng", "yhct-ch": "Châm cứu, thuốc, bài thuốc", "yhct-benh": "Bệnh học"},
  phcn: {"phcn-dc": "Đại cương, lượng giá", "phcn-tk": "Thần kinh, trẻ em", "phcn-cx": "Cơ xương khớp, tim phổi"},
  hscc: {"hscc-gm": "Gây mê, gây tê, giảm đau", "hscc-hs": "Hồi sức", "hscc-cc": "Cấp cứu, chống độc"},
  dt: {"dt-nc": "Thiết kế nghiên cứu, số đo", "dt-tk": "Thống kê", "dt-yt": "Dự phòng, tổ chức y tế"},
  dd: {"dd-cb": "Nhu cầu, vi chất", "dd-ls": "Dinh dưỡng lâm sàng", "dd-at": "An toàn thực phẩm"}
};
