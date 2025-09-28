import MacBooks from "./data.js";

$(document).ready(function () {
  $(".back-btn").hide();
  $(".mac-review").hide();

  $(".back-btn").on("click", () => {
    $(".mac-list").show();
    $(".back-btn").hide();
    $(".mac-review").hide().empty();
  });

  MacBooks.forEach((item, index) => {
    const activeRam = item.ram.find((r) => r.active);
    const activeRom = activeRam?.memory.find((m) => m.active);

    $(".mac-list").append(`
      <li class="mac-card" data-index="${index}">
        <div class="mac-card-img-div">
          <img src="${item.colors[0].images[0]}" alt="image">
        </div>
        <div class="mac-card-text">
          <h2>${item.name}</h2>
          <p>${activeRom ? activeRom.price.toLocaleString() : "N/A"} so'm</p>
        </div>
      </li>
    `);
  });

  $(".mac-list").on("click", ".mac-card", function () {
    const index = $(this).data("index");
    const mac = MacBooks[index];

    let activeRam = mac.ram.find((r) => r.active);
    let activeRom = activeRam?.memory.find((m) => m.active);
    let mainImage = mac.colors?.[0]?.images?.[0] || "fallback.png";
    let mainColor = mac.colors?.[0]?.colorName || "unknown";

    $(".mac-list").hide();
    $(".back-btn").show();
    $(".mac-review").show().empty();

    renderingReview(activeRam);

    function renderingReview(activeRam) {
      $(".mac-review").append(`
        <div class="carausel-wrapper">
          <ul class="carausel">
            ${mac.colors
              .map((obj) =>
                obj.images
                  .map(
                    (image) => `
                      <li class="carausel-item">
                        <img src="${image}" alt="image">
                      </li>
                    `
                  )
                  .join("")
              )
              .join("")}
          </ul>
        </div>
        <div class="mac-card-img-div review">
          <img src="${mainImage}" alt="image">
        </div>
        <div class="mac-review-text">
          <div>
            <h3>${mac.name}</h3>
            <h4>${mac.name.slice(-2)} ${activeRam ? activeRam.ramSize : ""}GB / ${activeRom ? activeRom.romSize : ""}GB ${mainColor.toUpperCase()}</h4>
          </div>
          <div class="ram-div">
            <h2>Ram</h2>
            <ul class="memory-btn-list">
              ${mac.ram
                .map(
                  (r) =>
                    `<li class="memory-btn ram-btn" data-ram="${r.ramSize}">${r.ramSize}GB</li>`
                )
                .join("")}
            </ul>
          </div>
          <div class="rom-div">
            <h2>Xotira hajmi</h2>
            <ul class="memory-btn-list">
              ${activeRam?.memory
                .map(
                  (m) =>
                    `<li class="memory-btn rom-btn" data-rom="${m.romSize}">${m.romSize}GB</li>`
                )
                .join("")}
            </ul>
          </div>
          <div class="colors-div">
            <h2>Ranglar : ${mainColor}</h2>
            <ul class="colors-div-list">
              ${mac.colors
                .map(
                  (c) =>
                    `<li class="colors-btn" style="background:${c.color}"></li>`
                )
                .join("")}
            </ul>
          </div>
          <div class="quantity-div">
            <button class="decrement">-</button>
            <input type="number" value="1" class="quantity-input">
            <button class="increment">+</button>
          </div>
          <div class="price">
            <h2>${activeRom ? activeRom.price.toLocaleString() : "N/A"} so'm</h2>
          </div>
        </div>
      `);

      $(".ram-btn").each(function () {
        if (parseInt($(this).data("ram")) === activeRam.ramSize) {
          $(this).addClass("active");
        } else {
          $(this).removeClass("active");
        }
      });

      $(".rom-btn").each(function () {
        if (parseInt($(this).data("rom")) === activeRom.romSize) {
          $(this).addClass("active");
        } else {
          $(this).removeClass("active");
        }
      });

      $(".carausel-item").on("click", function () {
        $(".carausel-item").removeClass("active");
        $(this).addClass("active");
        const imgSrc = $(this).find("img").attr("src");
        mainImage = imgSrc;
        $(".mac-card-img-div.review img").attr("src", imgSrc);
      });

      $(".ram-btn").on("click", function () {
        const selectedRam = parseInt($(this).data("ram"));
        mac.ram.forEach((r) => (r.active = r.ramSize === selectedRam));
        activeRam = mac.ram.find((r) => r.active);
        activeRam.memory.forEach((m, i) => (m.active = i === 0));
        activeRom = activeRam.memory.find((m) => m.active);
        $(".mac-review").empty();
        renderingReview(activeRam);
        updatePrice();
      });

      $(".mac-review").on("click", ".rom-btn", function () {
        if (!activeRam || !activeRam.memory) return;
        const selectedRom = parseInt($(this).data("rom"));
        activeRam.memory.forEach((m) => (m.active = m.romSize === selectedRom));
        activeRom = activeRam.memory.find((m) => m.active);
        if (!activeRom) return;
        $(".price h2").text(`${activeRom.price.toLocaleString()} so'm`);
        $(".mac-review-text h4").text(
          `${mac.name.slice(-2)} ${activeRam.ramSize}GB / ${activeRom.romSize}GB ${mainColor.toUpperCase()}`
        );
        $(".rom-btn").removeClass("active");
        $(this).addClass("active");
        updatePrice();
      });

      $($(".colors-btn")[0]).addClass("active");

      $(".colors-btn").on("click", function () {
        const colorIndex = $(this).index();
        const color = mac.colors[colorIndex];
        mainColor = color.colorName;
        if (!color || !color.images || color.images.length === 0) return;
        $(".carausel-item").removeClass("active");
        const $targetImg = $(`.carausel-item img[src="${color.images[0]}"]`);
        if ($targetImg.length) {
          $targetImg.closest(".carausel-item").addClass("active");
          $targetImg[0].scrollIntoView({ behavior: "smooth", block: "start" });
        }
        $(".mac-card-img-div.review img").attr("src", color.images[0]);
        $(".colors-btn").removeClass("active");
        $(this).addClass("active");
        $(".mac-review-text h4").text(
          `${mac.name.slice(-2)} ${activeRam.ramSize}GB / ${activeRom.romSize}GB ${mainColor.toUpperCase()}`
        );
        $(".colors-div h2").text(`Ranglar : ${mainColor.toUpperCase()}`);
      });

      function updatePrice() {
        const qty = parseInt($(".quantity-input").val(), 10) || 1;
        if (activeRom) {
          $(".price h2").text(
            `${(activeRom.price * qty).toLocaleString()} so'm`
          );
        }
      }

      $(".increment").on("click", function () {
        let current = parseInt($(".quantity-input").val(), 10) || 0;
        $(".quantity-input").val(current + 1);
        updatePrice();
      });

      $(".decrement").on("click", function () {
        let current = parseInt($(".quantity-input").val(), 10) || 0;
        if (current > 1) {
          $(".quantity-input").val(current - 1);
          updatePrice();
        }
      });

      $(".quantity-input").on("input", updatePrice);
    }
  });
});
