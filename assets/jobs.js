/* Jobs page content, shared by all three designs. Renders into #jobs-root.
   Content from Sakura Finest Ltd's own job listings (Sushi Chef, Commis Chef).
   Optional: data-intro-img="../images/x.jpg" on #jobs-root shows that photo,
   uncropped, beside the intro. */
(function () {
  var EMAIL = "sakurafinestlimited2021@hotmail.com";
  var JOBS = [
    {
      title: "Sushi Chef", jp: "寿司職人",
      tags: ["Full-time / Contract", "2–3+ years experience", "£29,000–£36,000 p/a"],
      intro: "We are seeking a skilled and reliable Sushi Chef to join our culinary team. The ideal candidate has strong knife skills, a deep understanding of sushi preparation, and the ability to work efficiently in a fast-paced environment while keeping high standards of quality and presentation.",
      sections: [
        ["Key responsibilities", [
          "Prepare sushi, sashimi, nigiri and specialty rolls to menu standards",
          "Ensure freshness and proper storage of fish and ingredients",
          "Keep your workstation clean, organised, stocked and ready for service",
          "Follow food hygiene, allergen, health and safety, and HACCP procedures at all times",
          "Check, label, rotate and store food deliveries correctly",
          "Assist with inventory, ingredient preparation and monitoring stock levels to reduce food waste",
          "Collaborate with the kitchen and front-of-house team to ensure smooth service",
          "Interact professionally with guests when working at the sushi bar"
        ]],
        ["Qualifications", [
          "Proven experience as a Sushi Chef or Sushi Cook",
          "Strong knife and fish-cutting skills",
          "Knowledge of Japanese cuisine and sushi techniques",
          "Able to work under pressure at peak times, or on your own",
          "Attention to detail and consistency",
          "Food handler's certification (or willingness to obtain one)",
          "A strong work ethic, openness to training in our methods, and a reliable, punctual, team-oriented approach",
          "Must be based in the UK with the legal right to work in the UK"
        ]],
        ["Preferred skills", [
          "Experience with high-volume service",
          "Creative menu development",
          "Omakase or specialty roll experience"
        ]],
        ["Pay & schedule", [
          "Starting pay negotiable based on experience, from £29,000 to £36,000 a year, paid monthly",
          "Centralised tips paid on the 15th and 31st of the month",
          "Schedule may include weekends and holidays; days and hours confirmed at interview"
        ]]
      ]
    },
    {
      title: "Commis Chef", jp: "見習い料理人", sub: "Japanese Hot Kitchen",
      tags: ["Full-time, permanent", "Monday – Saturday", "Competitive salary"],
      intro: "We are looking for an enthusiastic and reliable Commis Chef to join our hot-kitchen team. You'll work alongside our senior chefs to prepare and cook Japanese hot dishes, helping make sure every dish is prepared consistently, presented well and served at the highest standard. A great opportunity for someone who enjoys cooking, is interested in Japanese cuisine and wants to develop within a supportive family business.",
      sections: [
        ["Key responsibilities", [
          "Assist with preparing and cooking Japanese hot dishes, including ramen, rice and noodle dishes, grilled items, tempura, fried dishes, sauces and sides",
          "Prepare ingredients such as vegetables, meat, seafood, stocks, sauces and garnishes",
          "Follow recipes, portion controls, cooking methods and presentation standards",
          "Support the hot-kitchen team during busy service periods",
          "Keep your workstation clean, organised, stocked and ready for service",
          "Follow food hygiene, allergen, health and safety, and HACCP procedures at all times",
          "Check, label, rotate and store food deliveries correctly",
          "Help monitor stock levels and reduce unnecessary food waste",
          "Work positively and professionally as part of a close-knit kitchen and front-of-house team"
        ]],
        ["About you", [
          "Previous professional kitchen experience preferred, though training may be available for the right applicant",
          "A genuine interest in Japanese food and hot-kitchen cooking",
          "Basic knowledge of food hygiene and safe food handling",
          "Hard-working, positive and dependable",
          "Able to work calmly and efficiently in a busy kitchen",
          "Good attention to detail and a willingness to learn",
          "Available for shifts Monday to Saturday, including evenings where required"
        ]]
      ]
    }
  ];
  var OFFER = [
    ["Competitive pay", "Based on experience. Sushi Chef £29,000–£36,000 a year"],
    ["Centralised tips", "Shared out on the 15th and 31st of the month"],
    ["Staff meals", "Fed while you're on shift"],
    ["Employee discounts", "For Sakura team members"],
    ["Holiday & pension", "In line with UK employment requirements"],
    ["Training", "Development in Japanese sushi and hot-kitchen cooking"],
    ["A stable role", "In an established, family-run local business"],
    ["Room to grow", "Opportunities to progress within Sakura Finest Ltd, in a friendly, supportive and respectful workplace"]
  ];
  function list(items) { return "<ul>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>"; }

  var root = document.getElementById("jobs-root");
  if (!root) return;
  var introImg = root.getAttribute("data-intro-img");
  var intro =
    '<div class="jobs-intro">' +
      '<span class="sk-eyebrow">Careers · 採用</span>' +
      '<h2>We\'re hiring!</h2>' +
      '<p>Sakura Finest Ltd is a well-established, family-run Japanese restaurant in the heart of Weston-super-Mare: a modern Japanese restaurant and traditional sushi bar committed to quality, freshness and exceptional guest experiences. Having served the local community for nearly 10 years, we take pride in fresh, high-quality Japanese food and warm, attentive service.</p>' +
      '<p>We\'re looking for a <b>Sushi Chef</b> and a <b>Commis Chef</b> to join our team at 36 Boulevard, Weston-super-Mare, BS23 1NF.</p>' +
    '</div>';
  root.innerHTML =
    (introImg
      ? '<div class="jobs-split"><img class="jobs-split-img" src="' + introImg + '" alt="Sake and cherry blossom at Sakura">' + intro + '</div>'
      : intro) +

    '<figure class="team-photo"><div data-img="team"></div><figcaption>Meet the Sakura team</figcaption></figure>' +

    '<div class="jobs-grid">' + JOBS.map(function (j, i) {
      return '<article class="job-card" aria-labelledby="job-' + i + '">' +
        '<span class="job-jp">' + j.jp + '</span>' +
        '<h3 id="job-' + i + '">' + j.title + (j.sub ? '<small>' + j.sub + '</small>' : '') + '</h3>' +
        '<div class="job-tags">' + j.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + '</div>' +
        '<p>' + j.intro + '</p>' +
        j.sections.map(function (s) { return '<h4>' + s[0] + '</h4>' + list(s[1]); }).join("") +
        '<button type="button" class="job-apply" data-role="' + j.title + '">Apply now</button>' +
      '</article>';
    }).join("") + '</div>' +

    '<div class="jobs-offer">' +
      '<h3>What we offer</h3>' +
      '<div class="offer-grid">' + OFFER.map(function (o) { return '<div><b>' + o[0] + '</b><span>' + o[1] + '</span></div>'; }).join("") + '</div>' +
    '</div>' +

    '<div class="jobs-how">' +
      '<h3>How to apply</h3>' +
      '<p>Press <b>Apply now</b> on the role you want, or send your CV and a brief work history to <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.</p>' +
      '<p>You can also apply in person at 36 Boulevard, Weston-super-Mare, North Somerset, BS23 1NF, or message us on <a href="tel:+447399557533">07399 557 533</a>.</p>' +
    '</div>' +

    '<aside class="demo-note" style="margin:48px auto 0" role="note"><span class="demo-tag">Demo jobs page · not for publishing</span>' +
    '<p>The job details come from Sakura\'s own listings. Online CV upload will be set up before the page goes live.</p></aside>' +

    '<dialog class="apply-dialog" aria-labelledby="apply-title">' +
      '<span class="mon" aria-hidden="true"></span>' +
      '<h3 id="apply-title">Online applications coming soon</h3>' +
      '<p class="apply-role"></p>' +
      '<p>On the live site you\'ll upload your CV here, and it goes straight to <b>' + EMAIL + '</b>.</p>' +
      '<button type="button" class="apply-close">OK</button>' +
    '</dialog>';

  var dlg = root.querySelector(".apply-dialog");
  root.querySelectorAll(".job-apply").forEach(function (b) {
    b.addEventListener("click", function () {
      dlg.querySelector(".apply-role").textContent = "Applying for: " + b.getAttribute("data-role");
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
  });
  dlg.querySelector(".apply-close").addEventListener("click", function () { dlg.close ? dlg.close() : dlg.removeAttribute("open"); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
})();
