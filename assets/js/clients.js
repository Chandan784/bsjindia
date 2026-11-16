
(() => {
  const clients = window.BSJ_CLIENTS || [];
  const container = document.getElementById("bsj-clients-section");

  if (!container || !clients.length) return;

  const createCard = (client) => {
    const card = document.createElement("div");

    card.className =
      "flex h-32 w-44 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl sm:w-48";

    if (client.logo) {
      const img = document.createElement("img");
      img.src = client.logo;
      img.alt = client.name + " logo";
      img.loading = "lazy";
      img.className =
        "h-12 w-full object-contain grayscale opacity-70 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100";

      img.onerror = () => {
        img.remove();
        showName();
      };

      card.classList.add("group");
      card.appendChild(img);
    } else {
      showName();
    }

    function showName() {
      if (card.querySelector(".client-fallback")) return;

      const fallback = document.createElement("strong");
      fallback.className =
        "text-lg font-black tracking-tight text-slate-700";
      fallback.textContent = client.name;
      fallback.classList.add("client-fallback");
      card.appendChild(fallback);
    }

    const name = document.createElement("span");
    name.className =
      "text-xs font-bold uppercase tracking-wider text-slate-500";
    name.textContent = client.name;

    card.appendChild(name);

    return card;
  };

  // Create the logo group
  const createGroup = (duplicate = false) => {
    const group = document.createElement("div");

    group.className = "flex shrink-0 gap-5 pr-5";

    clients.forEach(client => {
      const card = createCard(client);

      if (duplicate) {
        card.setAttribute("aria-hidden", "true");
      }

      group.appendChild(card);
    });

    return group;
  };

  container.innerHTML = `
    <section class="relative overflow-hidden bg-white py-20 lg:py-28">

      <div class="mx-auto max-w-7xl px-5 sm:px-8">

        <div class="mx-auto mb-14 max-w-3xl text-center">

          <span class="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-700">
            <span class="h-2 w-2 animate-pulse rounded-full bg-blue-600"></span>
            Our Client Network
          </span>

          <h2 class="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Trusted Names.
            <span class="text-blue-700">Stronger Partnerships.</span>
          </h2>

          <p class="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            Building lasting relationships through precision engineering,
            advanced hot runner technology and dependable support.
          </p>

        </div>

        <div class="mb-8 flex items-center justify-center gap-3">
          <span class="h-px w-12 bg-blue-200"></span>
          <span class="text-xs font-bold uppercase tracking-widest text-slate-400">
            Companies featured in our brochure
          </span>
          <span class="h-px w-12 bg-blue-200"></span>
        </div>

        <div id="bsj-marquee" class="relative overflow-hidden">

          <div class="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24"></div>

          <div class="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24"></div>

          <div id="bsj-marquee-track" class="flex w-max py-5"></div>

        </div>

        <div class="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">

          <span class="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
            Engineering Excellence
          </span>

          <span class="hidden h-1 w-1 rounded-full bg-slate-300 sm:block"></span>

          <span class="text-sm font-medium text-slate-500">
            Precision · Quality · Partnership
          </span>

        </div>

      </div>
    </section>
  `;

  const track = container.querySelector("#bsj-marquee-track");
  const marquee = container.querySelector("#bsj-marquee");

  track.appendChild(createGroup());
  track.appendChild(createGroup(true));

  // Continuous scrolling
  let position = 0;
  let previousTime = 0;
  let animationFrame;
  let paused = false;

  const speed = 35;

  function animate(time) {
    if (!previousTime) previousTime = time;

    const delta = Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;

    if (!paused && !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      position += speed * delta;

      const halfWidth = track.scrollWidth / 2;

      if (halfWidth > 0 && position >= halfWidth) {
        position -= halfWidth;
      }

      track.style.transform = `translateX(-${position}px)`;
    }

    animationFrame = requestAnimationFrame(animate);
  }

  marquee.addEventListener("mouseenter", () => {
    paused = true;
  });

  marquee.addEventListener("mouseleave", () => {
    paused = false;
  });

  marquee.addEventListener("touchstart", () => {
    paused = true;
  }, { passive: true });

  marquee.addEventListener("touchend", () => {
    paused = false;
  }, { passive: true });

  animationFrame = requestAnimationFrame(animate);

  // Reveal animation
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("opacity-0", "translate-y-6");
        entry.target.classList.add("opacity-100", "translate-y-0");
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  container.querySelectorAll("h2, p, #bsj-marquee").forEach(element => {
    element.classList.add(
      "opacity-0",
      "translate-y-6",
      "transition-all",
      "duration-700"
    );

    reveal.observe(element);
  });

})();
