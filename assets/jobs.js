/* Jobs page content, shared by all three designs. Renders into #jobs-root.
   Roles and contact details come from Sakura's "We are hiring" Facebook post
   (30 November 2026): full-time Commis Chef and Sushi Chef.
   The duties and requirements are standard descriptions to confirm with Sakura. */
(function () {
  var EMAIL = "sakurafinestlimited2021@hotmail.com";
  var JOBS = [
    {
      title: "Sushi Chef", jp: "寿司職人",
      intro: "Lead the sushi counter: the heart of Sakura. You'll prepare sashimi, nigiri and rolls that guests rate among the best in Weston-super-Mare.",
      does: [
        "Prepare sashimi, nigiri, hosomaki and signature rolls to a consistently high standard",
        "Break down and portion whole fish such as sea bream, sea bass, mackerel and tuna loin",
        "Prepare and season sushi rice for every service",
        "Check fish quality, rotate stock and keep the counter immaculate",
        "Help train and guide the commis chef"
      ],
      wants: [
        "Proven experience as a sushi chef",
        "Excellent knife skills and fish-handling knowledge",
        "A good understanding of food safety and allergen procedures",
        "Calm, tidy and organised during busy services"
      ]
    },
    {
      title: "Commis Chef", jp: "見習い料理人",
      intro: "Start or grow your career in a Japanese kitchen, learning directly from Head Chef Ohmar Velarde.",
      does: [
        "Support the chefs with daily preparation: vegetables, sauces, garnishes and mise en place",
        "Help prepare starters, tempura, katsu and donburi during service",
        "Keep your station and the kitchen clean, safe and organised",
        "Follow food hygiene, temperature and allergen procedures",
        "Learn Japanese techniques, from knife work to sushi basics"
      ],
      wants: [
        "A real passion for food and a willingness to learn",
        "Reliable, punctual and a good team player",
        "Kitchen experience is helpful but not essential: full training given",
        "A Level 2 Food Hygiene certificate is a plus"
      ]
    }
  ];
  function list(items) { return "<ul>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>"; }

  var root = document.getElementById("jobs-root");
  if (!root) return;
  root.innerHTML =
    '<div class="jobs-intro">' +
      '<span class="sk-eyebrow">Careers · 採用</span>' +
      '<h2>We\'re hiring!</h2>' +
      '<p>Sakura is growing, and we\'re looking for two full-time chefs to join Head Chef Ohmar Velarde\'s kitchen on the Boulevard in Weston-super-Mare. If you love Japanese food and want to work somewhere guests rate 4.8★, we\'d love to hear from you.</p>' +
    '</div>' +
    '<figure class="team-photo"><div data-img="team"></div><figcaption>Meet the Sakura team</figcaption></figure>' +

    '<div class="jobs-grid">' + JOBS.map(function (j, i) {
      return '<article class="job-card" aria-labelledby="job-' + i + '">' +
        '<span class="job-jp">' + j.jp + '</span>' +
        '<h3 id="job-' + i + '">' + j.title + '</h3>' +
        '<div class="job-tags"><span>Full time</span><span>Kitchen</span><span>Weston-super-Mare</span></div>' +
        '<p>' + j.intro + '</p>' +
        '<h4>What you\'ll do</h4>' + list(j.does) +
        '<h4>What we\'re looking for</h4>' + list(j.wants) +
        '<button type="button" class="job-apply" data-role="' + j.title + '">Apply now</button>' +
      '</article>';
    }).join("") + '</div>' +

    '<div class="jobs-offer">' +
      '<h3>Why join Sakura</h3>' +
      '<div class="offer-grid">' +
        '<div><b>Full-time hours</b><span>A steady, full-time position</span></div>' +
        '<div><b>Learn from the best</b><span>Training under Head Chef Ohmar Velarde</span></div>' +
        '<div><b>A loved restaurant</b><span>Rated 4.8★ from 882 Google reviews</span></div>' +
        '<div><b>Pay</b><span>Discussed at interview, based on experience</span></div>' +
      '</div>' +
    '</div>' +

    '<div class="jobs-how">' +
      '<h3>How to apply</h3>' +
      '<p>Press <b>Apply now</b> on the role you want, or send your CV to <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>. ' +
      'You can also call us on <a href="tel:+441934418388">01934 418388</a> or drop your CV in at 36 Boulevard, Weston-super-Mare, BS23 1NF.</p>' +
    '</div>' +

    '<aside class="demo-note" style="margin:48px auto 0" role="note"><span class="demo-tag">Demo jobs page · not for publishing</span>' +
    '<p>These two roles come from Sakura\'s hiring post. The duties and requirements are example descriptions to confirm with Sakura before publishing.</p></aside>' +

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
