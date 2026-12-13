(function () {
  const cfg = window.CLIENT_CONFIG;
  if (!cfg) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.title = `${cfg.brandName} | Detailing & PPF in ${cfg.city}`;
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (cfg[key]) el.textContent = cfg[key];
  });

  const heroImage = document.getElementById("heroImage");
  if (heroImage && cfg.heroImage) {
    heroImage.src = cfg.heroImage;
    heroImage.alt = cfg.heroImageAlt || `${cfg.brandName} showcase vehicle`;
  }

  const compareBeforeImg = document.getElementById("compareBeforeImg");
  const compareAfterImg = document.getElementById("compareAfterImg");
  if (compareBeforeImg && cfg.finishBeforeImage) {
    compareBeforeImg.src = cfg.finishBeforeImage;
    compareBeforeImg.alt = cfg.finishBeforeAlt || "Before paint correction";
  }
  if (compareAfterImg && cfg.finishAfterImage) {
    compareAfterImg.src = cfg.finishAfterImage;
    compareAfterImg.alt = cfg.finishAfterAlt || "After paint correction";
  }

  const phoneLink = document.getElementById("phoneLink");
  if (phoneLink) phoneLink.href = `tel:${cfg.phoneRaw}`;

  const strataBeatsEl = document.getElementById("strataBeats");
  cfg.strataLayers.forEach((layer, idx) => {
    const plateLabel = document.querySelector(`[data-layer-plate="${idx}"] .plate-label`);
    if (plateLabel && layer.name) plateLabel.textContent = layer.name;

    const item = document.createElement("div");
    item.className = `strata-beat${idx === 0 ? " is-active" : ""}`;
    item.dataset.layerBeat = String(idx);
    item.innerHTML = `<h3>${layer.headline}</h3><p>${layer.detail}</p>`;
    item.addEventListener("click", () => setActiveStrata(idx));
    strataBeatsEl.appendChild(item);
  });

  const pricingRowsEl = document.getElementById("pricingRows");
  const packageSelect = document.getElementById("packageSelect");
  const sizeSelect = document.getElementById("sizeSelect");
  let activeSize = "coupe";

  const formatUSD = (num) => `$${Math.round(num).toLocaleString("en-US")}`;

  cfg.packages.forEach((pkg) => {
    const row = document.createElement("div");
    row.className = "pricing-row";
    row.innerHTML = `
      <div>
        <h3 class="pricing-name">${pkg.name}</h3>
        <div class="pricing-turnaround">${pkg.turnaround}</div>
      </div>
      <p class="pricing-summary">${pkg.summary}</p>
      <div class="pricing-amount" data-price-id="${pkg.id}">${formatUSD(pkg.prices[activeSize])}</div>
      <button type="button" class="pricing-select-link" data-choose-pkg="${pkg.id}">
        Select tier &rarr;
      </button>
    `;
    pricingRowsEl.appendChild(row);

    const opt = document.createElement("option");
    opt.value = pkg.id;
    opt.textContent = pkg.name;
    packageSelect.appendChild(opt);
  });

  pricingRowsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-choose-pkg]");
    if (!btn) return;
    packageSelect.value = btn.getAttribute("data-choose-pkg");
    sizeSelect.value = activeSize;
    document.getElementById("reserve").scrollIntoView({ behavior: "smooth" });
  });

  const deliveriesEl = document.getElementById("deliveriesList");
  cfg.deliveries.forEach((item) => {
    const article = document.createElement("article");
    article.className = "delivery-item";
    article.innerHTML = `
      <div class="delivery-media">
        <img src="${item.image}" alt="${item.imageAlt || item.vehicle}" loading="lazy" decoding="async" />
      </div>
      <h3 class="delivery-vehicle">${item.vehicle}</h3>
      <div class="delivery-work">${item.work}</div>
      <p class="delivery-quote">"${item.quote}"</p>
      <div class="delivery-owner">${item.owner}</div>
    `;
    deliveriesEl.appendChild(article);
  });

  const siteHeader = document.getElementById("siteHeader");
  const updateHeader = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  const plates = Array.from(document.querySelectorAll("[data-layer-plate]"));
  const beats = Array.from(document.querySelectorAll("[data-layer-beat]"));
  let currentStrata = 0;

  function setActiveStrata(index) {
    currentStrata = index;
    const spread = window.innerWidth >= 900 ? 48 : 30;
    plates.forEach((plate) => {
      const idx = Number(plate.dataset.layerPlate);
      const offset = (1.5 - idx) * spread;
      const lift = idx === index ? -12 : 0;
      const scale = idx === index ? 1.03 : 0.98;
      plate.style.transform = `translateY(${offset + lift}px) rotateX(55deg) rotateZ(-28deg) scale(${scale})`;
      plate.classList.toggle("is-active", idx === index);
      plate.style.opacity = idx === index ? "1" : "0.78";
    });

    beats.forEach((beat) => {
      beat.classList.toggle("is-active", Number(beat.dataset.layerBeat) === index);
    });
  }
  setActiveStrata(0);

  const compareRange = document.getElementById("compareRange");
  const compareAfterMask = document.getElementById("compareAfterMask");
  const compareDivider = document.getElementById("compareDivider");

  function updateWipe(percent) {
    compareAfterMask.style.clipPath = `inset(0 0 0 ${percent}%)`;
    compareDivider.style.left = `${percent}%`;
  }
  updateWipe(compareRange.value);
  compareRange.addEventListener("input", (e) => updateWipe(e.target.value));

  const sizeRadios = Array.from(document.querySelectorAll('input[name="vehicleSize"]'));
  const segmentIndicator = document.getElementById("segmentIndicator");

  sizeRadios.forEach((radio, idx) => {
    radio.addEventListener("change", () => {
      if (!radio.checked) return;
      activeSize = radio.value;
      segmentIndicator.style.transform = `translateX(${idx * 100}%)`;

      cfg.packages.forEach((pkg) => {
        const el = document.querySelector(`[data-price-id="${pkg.id}"]`);
        if (!el) return;
        const currentVal = Number(el.textContent.replace(/[^0-9]/g, "")) || pkg.prices[activeSize];
        const targetVal = pkg.prices[activeSize];

        if (window.gsap && !prefersReduced) {
          const counter = { val: currentVal };
          gsap.to(counter, {
            val: targetVal,
            duration: 0.38,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = formatUSD(counter.val);
            }
          });
        } else {
          el.textContent = formatUSD(targetVal);
        }
      });
    });
  });

  const reserveForm = document.getElementById("reserveForm");
  const formStatus = document.getElementById("formStatus");
  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const vehicle = document.getElementById("vehicleInput").value.trim();
    const pkgObj = cfg.packages.find((p) => p.id === packageSelect.value) || cfg.packages[0];
    const estPrice = formatUSD(pkgObj.prices[sizeSelect.value]);

    formStatus.textContent = `Request logged for ${vehicle} (${pkgObj.name}, est. ${estPrice}). Expect a text from ${cfg.brandName} within 2 hours.`;
    reserveForm.reset();
  });

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = window.Lenis ? new Lenis({ autoRaf: false, anchors: true }) : null;
      const onScroll = () => ScrollTrigger.update();
      const onTick = (time) => {
        if (lenis) lenis.raf(time * 1000);
      };

      if (lenis) {
        lenis.on("scroll", onScroll);
        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);
      }

      if (window.SplitText) {
        SplitText.create(".hero-title", {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.85,
              stagger: 0.09,
              ease: "power3.out"
            });
          }
        });
      }

      gsap.fromTo(
        ".hero-img",
        { scale: 1.02, yPercent: 0 },
        {
          scale: 1.14,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        }
      );

      gsap.utils.toArray(".delivery-media img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: img,
              start: "top 88%",
              once: true
            }
          }
        );
      });

      gsap.utils.toArray(".pricing-row, .delivery-item").forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });

      mm.add("(min-width: 900px)", () => {
        ScrollTrigger.create({
          trigger: "#strataStage",
          start: "center center",
          end: "+=140%",
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const idx = Math.min(3, Math.floor(self.progress * 4));
            setActiveStrata(idx);
          }
        });
      });

      return () => {
        if (lenis) {
          gsap.ticker.remove(onTick);
          lenis.off("scroll", onScroll);
          lenis.destroy();
        }
      };
    });
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => setActiveStrata(currentStrata), 150);
  });
})();
