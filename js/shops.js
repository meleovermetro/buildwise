(function initShopsPage() {
  const shops = [
    {
      name: "start.ba", location: "Sarajevo", url: "https://start.ba/",
      price: 5, delivery: 4, access: 4, availability: 5,
      reason: "Početna strana direktno ističe povoljne laptopove, računare i široku ponudu IT opreme. Dobra cijena i izbor, ali stranica nije specijalizovana samo za PC komponente."
    },
    {
      name: "DIDAKTA.ba", location: "Sarajevo", url: "https://didakta.ba/",
      price: 3, delivery: 4, access: 4, availability: 4,
      reason: "Gaming fokus i jasna ponuda opreme daju dobru pristupačnost. Početna stranica ne ističe cijene kao glavnu prednost, pa je procjena cijena srednja."
    },
    {
      name: "Techno MIN", location: "Lukavica", url: "https://min.ba/",
      price: 5, delivery: 4, access: 4, availability: 4,
      reason: "Početna strana izričito ističe najpovoljnije cijene i modernu navigaciju. Dobra opcija za cijenu, iako ponuda nije ograničena samo na računarstvo."
    },
    {
      name: "TehnoLix", location: "Sarajevo", url: "https://www.tehnolix.ba/",
      price: 3, delivery: 4, access: 3, availability: 4,
      reason: "Jasan webshop sa kategorijama i modernim prikazom. Početna stranica nije izričito isticala cijenu kao glavnu prednost, pa je rang cijene srednji."
    },
    {
      name: "Electronic Center", location: "Sarajevo", url: "https://www.electronic.ba/",
      price: 3, delivery: 4, access: 4, availability: 5,
      reason: "Više od 30 godina iskustva, široka IT ponuda i jasna početna stranica. Dobar izbor i povjerenje, ali cijena nije glavna poruka stranice."
    },
    {
      name: "IT Shop / Telnet", location: "Sarajevo", url: "https://www.itshop.ba/",
      price: 4, delivery: 4, access: 5, availability: 4,
      reason: "Moderni webshop i jasna navigacija čine pristupačnost vrlo dobrim. Širok katalog i pregledne kategorije daju dobar ukupni rang."
    },
    {
      name: "A1 Team Technoshop", location: "Sarajevo", url: "https://a1team.ba/",
      price: 4, delivery: 5, access: 5, availability: 4,
      reason: "Nova i refurbished oprema, garancija i brza dostava u BiH. Dobra cijena može se naći posebno u refurbished ponudi."
    },
    {
      name: "Imtec", location: "Sarajevo / više gradova", url: "https://imtec.ba/",
      price: 3, delivery: 5, access: 4, availability: 5,
      reason: "Veći lanac sa više lokacija, širokim izborom i dostavom širom BiH. Dobra dostupnost i povjerenje, ali cijena nije istaknuta kao glavna prednost."
    },
    {
      name: "UNI-EXPERT / laptopi.ba", location: "Sarajevo", url: "https://laptopi.ba/",
      price: 5, delivery: 5, access: 4, availability: 4,
      reason: "Specijalizovana trgovina laptopa koja direktno ističe najveći izbor i najpovoljnije cijene. Vrlo dobra opcija za laptop, ali nije najveći izbor PC komponenti."
    },
    {
      name: "Plus.ba", location: "Sarajevo / Online", url: "https://plus.ba/",
      price: 5, delivery: 5, access: 4, availability: 5,
      reason: "Početna strana ističe akcijske cijene, rate i dostavu 24–48h. Širok izbor laptopa, računara i komponenti daje vrlo visok ukupni rang."
    },
    {
      name: "PC Plus", location: "Sarajevo", url: "https://www.pcplus.ba/",
      price: 3, delivery: 5, access: 5, availability: 5,
      reason: "Jasne cijene sa PDV-om, dostava, garancija i servis u Sarajevu. Visoka pouzdanost i pristupačnost, ali stranica ne ističe najniže cijene."
    },
    {
      name: "Doper-Tech", location: "Kiseljak", url: "https://doper.ba/",
      price: 4, delivery: 4, access: 5, availability: 4,
      reason: "Moderni webshop i jasna navigacija daju dobru pristupačnost. Javnih podataka o cijeni i dostavi na početnoj stranici ima manje, pa je rang srednji."
    },
    {
      name: "JURCOMM COMPUTERS", location: "Mostar", url: "https://www.jurcomm.ba/",
      price: 4, delivery: 5, access: 5, availability: 5,
      reason: "Konačne cijene sa PDV-om, preuzimanje u trgovini i dostava širom BiH. Jasna lokacija i dobro organizovana početna stranica daju visok rang."
    },
    {
      name: "CPU Infotech", location: "Cazin", url: "https://cpuinfotech.ba/",
      price: 4, delivery: 4, access: 4, availability: 4,
      reason: "Početna strana prikazuje ponudu i akcije, ali trgovina nije specijalizovana samo za PC opremu. Cijena i pristupačnost su srednje do dobre."
    },
    {
      name: "ProComp.ba", location: "Zenica", url: "https://procomp.ba/",
      price: 4, delivery: 4, access: 4, availability: 5,
      reason: "Širok izbor računara, gaming opreme i druge tehnike. Dobar izbor i jasna ponuda, ali početna stranica ne ističe cijenu kao glavnu prednost."
    },
    {
      name: "SLOT.ba", location: "Zenica / Online", url: "https://slot.ba/",
      price: 4, delivery: 4, access: 4, availability: 5,
      reason: "Širok katalog i jasna kategorizacija proizvoda. Dobar izbor i pristupačnost, ali cijena nije direktno istaknuta na početnoj stranici."
    },
    {
      name: "Genelec", location: "Tuzla / više gradova", url: "https://genelec.ba/",
      price: 3, delivery: 5, access: 4, availability: 5,
      reason: "Široka ponuda elektronike i više lokacija daju dobru dostupnost. Nije specijalizovana samo za PC opremu, pa je procjena cijene srednja."
    },
    {
      name: "ABC Shop", location: "Tuzla / Online", url: "https://www.abcshop.ba/",
      price: 4, delivery: 5, access: 5, availability: 5,
      reason: "Moderni webshop, dealovi dana i jasne kategorije. Dobra opcija za akcijske cijene i pristupačnost."
    },
    {
      name: "Delta PC", location: "Banja Luka", url: "https://deltapcshop.com/",
      price: 4, delivery: 5, access: 4, availability: 5,
      reason: "Početna strana ističe kvalitet, cijene i brzu dostavu širom BiH. Dobra opcija za korisnike iz Banja Luke i okolice."
    },
    {
      name: "Media Market", location: "Banja Luka", url: "https://mediamarket.rs.ba/",
      price: 5, delivery: 5, access: 4, availability: 4,
      reason: "Početna strana direktno ističe povoljne cijene, novu i polovnu opremu te brzu dostavu. Dobra opcija za korisnike koji traže nižu cijenu."
    },
    {
      name: "Infocom Računari", location: "Banja Luka", url: "https://infocom.ba/",
      price: 4, delivery: 5, access: 5, availability: 5,
      reason: "Moderni webshop i širok izbor daju dobru pristupačnost. Početna stranica nije direktno isticala cijenu kao glavnu prednost."
    },
    {
      name: "PCShop.ba", location: "Online dostava BiH", url: "https://www.pcshop.ba/",
      price: 4, delivery: 4, access: 5, availability: 5,
      reason: "Specijalizovan za računare, laptopove i PC komponente, uz jasne kategorije. Dobra opcija za PC opremu, ali nije vidljivo da ima najbolju cijenu."
    },
    {
      name: "PC Prodaja", location: "Online dostava BiH", url: "https://pcprodaja.ba/",
      price: 4, delivery: 4, access: 3, availability: 4,
      reason: "Online dostava širom BiH i fokus na računarstvo. Početna stranica trenutno nije bila dostupna za pouzdanu procjenu pristupačnosti."
    },
    {
      name: "Terabajt", location: "Online dostava BiH", url: "https://terabajt.ba/",
      price: 4, delivery: 4, access: 4, availability: 4,
      reason: "Computer shop i servis sa jasnom fokusom na računare i fiskalne kase. Dobra opcija za lokalni servis, ali nije specijalizovan samo za gaming PC."
    }
  ];

  const grid = document.getElementById("shops-grid");
  const sortSelect = document.getElementById("shops-sort");
  const citySelect = document.getElementById("shops-city");
  if (!grid || !sortSelect || !citySelect) return;

  function overallScore(shop) {
    return (shop.price * .40) + (shop.delivery * .20) + (shop.access * .20) + (shop.availability * .20);
  }

  function rankLabel(score) {
    if (score >= 4.2) return ["Visoko", "high"];
    if (score >= 3.5) return ["Srednje", "medium"];
    return ["Nisko", "low"];
  }

  function render() {
    const city = citySelect.value;
    const sort = sortSelect.value;
    const filtered = shops.filter(shop => {
      if (city === "all") return true;
      return shop.location.toLowerCase().includes(city.toLowerCase());
    });

    const scoreKey = {
      overall: overallScore,
      price: shop => shop.price,
      delivery: shop => shop.delivery,
      access: shop => shop.access,
      availability: shop => shop.availability
    };

    filtered.sort((a, b) => scoreKey[sort](b) - scoreKey[sort](a));
    document.getElementById("shops-count").textContent = filtered.length;

    if (!filtered.length) {
      grid.innerHTML = `<div class="shops-empty">Nema trgovina koje odgovaraju pretrazi.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(shop => {
      const overall = overallScore(shop);
      const [rank, rankClass] = rankLabel(overall);
      return `
        <article class="shop-card">
          <div class="shop-preview">
            <img
              src="https://image.thum.io/get/width/1200/crop/800/noanimate/${shop.url}"
              alt="${shop.name} početna stranica"
              loading="lazy"
              referrerpolicy="no-referrer"
            >
            <a class="shop-preview-link" href="${shop.url}" target="_blank" rel="noopener noreferrer">Otvori punu stranicu</a>
          </div>
          <div class="shop-content">
            <div class="shop-topline">
              <div>
                <h3 class="shop-name">${shop.name}</h3>
                <span class="shop-location">${shop.location}</span>
              </div>
              <span class="shop-rank ${rankClass}">${rank} · ${overall.toFixed(1)}/5</span>
            </div>
            <p class="shop-reason">${shop.reason}</p>
            <div class="shop-scores">
              <div class="shop-score"><span>Cijena</span><strong>${shop.price}/5</strong></div>
              <div class="shop-score"><span>Dostava</span><strong>${shop.delivery}/5</strong></div>
              <div class="shop-score"><span>Pristup</span><strong>${shop.access}/5</strong></div>
              <div class="shop-score"><span>Izbor</span><strong>${shop.availability}/5</strong></div>
            </div>
            <div class="shop-footer">
              <a href="${shop.url}" target="_blank" rel="noopener noreferrer">Posjeti webshop →</a>
              <span>Procjena na osnovu početne stranice</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".shop-preview img").forEach(image => {
      image.addEventListener("error", () => {
        image.style.display = "none";
        image.closest(".shop-preview").classList.add("preview-failed");
      });
    });
  }

  sortSelect.addEventListener("change", render);
  citySelect.addEventListener("change", render);
  render();
})();
