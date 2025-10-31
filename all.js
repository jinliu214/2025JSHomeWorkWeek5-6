let data = [];
const url =
  "https://raw.githubusercontent.com/hexschool/js-training/main/travelApi.json";

const ticketArea = document.querySelector(".ticketCard-area");
const regionSearch = document.querySelector(".regionSearch");
const searchResultText = document.querySelector("#searchResult-text");

const ticketName = document.querySelector("#ticketName");
const ticketImgUrl = document.querySelector("#ticketImgUrl");
const ticketRegion = document.querySelector("#ticketRegion");
const ticketPrice = document.querySelector("#ticketPrice");
const ticketNum = document.querySelector("#ticketNum");
const ticketRate = document.querySelector("#ticketRate");
const ticketDescription = document.querySelector("#ticketDescription");
const addTicketBtn = document.querySelector(".addTicket-btn");
const addTicketForm = document.querySelector(".addTicket-form");

// 新增套票
addTicketBtn.addEventListener("click", function () {
  let obj = {
    id: data.length,
    name: ticketName.value.trim(),
    imgUrl: ticketImgUrl.value.trim(),
    area: ticketRegion.value,
    description: ticketDescription.value.trim(),
    group: Number(ticketNum.value),
    price: Number(ticketPrice.value),
    rate: Number(ticketRate.value),
  };

  data.push(obj);
  addTicketForm.reset();
  regionSearch.value = "";
  renderTickets(data);
  updateChartData(); // 更新圖表數據
});

// 地區篩選
regionSearch.addEventListener("change", function () {
  if (regionSearch.value === "") {
    renderTickets(data);
  } else {
    let filterData = data.filter(
      (ticket) => ticket.area === regionSearch.value
    );
    renderTickets(filterData);
  }
});

// 渲染套票列表
function renderTickets(tickets) {
  let ticketList = tickets
    .map(
      (ticket) => `
    <li class="ticketCard">
      <div class="ticketCard-img">
        <a href="#">
          <img src="${ticket.imgUrl}" alt="" />
        </a>
        <div class="ticketCard-region">${ticket.area}</div>
        <div class="ticketCard-rank">${ticket.rate}</div>
      </div>
      <div class="ticketCard-content">
        <div>
          <h3>
            <a href="#" class="ticketCard-name">${ticket.name}</a>
          </h3>
          <p class="ticketCard-description">${ticket.description}</p>
        </div>
        <div class="ticketCard-info">
          <p class="ticketCard-num">
            <span><i class="fas fa-exclamation-circle"></i></span>
            剩下最後 <span id="ticketCard-num">${ticket.group}</span> 組
          </p>
          <p class="ticketCard-price">
            TWD <span id="ticketCard-price">$${ticket.price}</span>
          </p>
        </div>
      </div>
    </li>
  `
    )
    .join("");

  ticketArea.innerHTML = ticketList;
  searchResultText.textContent = `本次搜尋共 ${tickets.length} 筆資料`;
}

// 更新圖表數據
function updateChartData() {
  const totalObj = data.reduce((acc, item) => {
    acc[item.area] = (acc[item.area] || 0) + 1;
    return acc;
  }, {});

  const newData = Object.entries(totalObj); // [["高雄", 2], ["台北", 1], ["台中", 1]]

  c3.generate({
    bindto: "#chart",
    color: {
      pattern: ["#E68618", "#26C0C7", "#5151D3", "#fff000"],
    },
    size: {
      width: 150,
    },
    data: {
      columns: newData,
      type: "donut",
    },
    donut: {
      label: {
        show: false,
      },
      title: "套票地區比重",
      width: 10,
    },
  });
}

// 獲取初始數據
async function getData() {
  try {
    const response = await axios.get(url);
    data = response.data.data;
    renderTickets(data);
    updateChartData(); // 初始化圖表數據
  } catch (error) {
    console.error("發生錯誤", error);
  }
}

getData();
