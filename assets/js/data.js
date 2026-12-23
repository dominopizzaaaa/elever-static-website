/* =====================================================================
   ÉLEVER BADMINTON — SITE DATA
   ---------------------------------------------------------------------
   Single source of truth for every page that renders from a list:
   coaches, development pathways, class schedule, camps, events,
   partners and articles.

   >>> THIS IS THE FILE ÉLEVER EDITS. Nothing here is baked into markup.

   Entries flagged  placeholder: true  are structural samples so the page
   can be seen working. Replace the content and remove the flag — any
   entry still flagged renders with a small "sample" tag so nothing
   unverified is ever presented to the public as fact.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     COACHES  — About page grid + one generated page each
     `photo` is the square headshot built by tools/build-coach-photos.sh
     from assets/img/Photos/Coaches/, so <slug> must match that file name.
     --------------------------------------------------------------- */
  var COACHES = [
    {
      slug: 'loh-kean-hean', name: 'Loh Kean Hean', photo: 'assets/img/coaches/loh-kean-hean.jpg',
      role: 'Co-Founder · Technical Director', aboutName: 'Kean Hean', cert: 'BWF Level 1', group: 'founder',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Emergence', 'Elite'], languages: ['English', 'Mandarin'],
      shortBio: "Kean Hean is the Co-Founder and Technical Director of Élever Badminton, where he leads the academy's coaching philosophy and designs its training programmes for players of all ages and abilities.",
      bio: [
        "Kean Hean is the Co-Founder and Technical Director of Élever Badminton, where he leads the academy's coaching philosophy and designs its training programmes for players of all ages and abilities.",
        "A former Singapore National Team athlete, Kean Hean represented Singapore for over 12 years, reaching a career-high world ranking of No. 22 in Men's Doubles. His achievements include a bronze medal at the 2022 Commonwealth Games and six SEA Games medals, bringing world-class experience into every programme.",
        "Kean Hean co-founded Élever in 2023 with a vision to make quality badminton coaching more accessible. Having dedicated much of his life to the sport, he is passionate about giving back by sharing the knowledge, values, and opportunities badminton has given him while inspiring more people to enjoy the game.",
        'Known for his patient, approachable, and engaging coaching style, Kean Hean specialises in doubles development. His signature 50/50 philosophy balances game-based learning with sport-specific training, helping players build strong fundamentals, grow with confidence, and develop a lifelong love for badminton.'
      ],
      achievements: [
        'Former Singapore National Team Athlete',
        'Former World Rank No. 22 in Men’s Doubles',
        'Bronze Medallist | Birmingham 2022 Commonwealth Games',
        'Six-time SEA Games Medallist'
      ]
    },
    {
      slug: 'eng-chin-an', name: 'Eng Chin An', photo: 'assets/img/coaches/eng-chin-an.jpg',
      role: 'Co-Founder', cert: '', group: 'founder',
      certifications: [],
      coaching: ['Essentials', 'Emergence'], languages: ['English', 'Mandarin'],
      shortBio: 'Chin An is the Co-Founder of Élever Badminton, where he oversees business operations, marketing, and events, while shaping the academy’s efforts to grow the sport and bring communities together.',
      bio: [
        'Chin An is the Co-Founder of Élever Badminton, where he oversees business operations, marketing, and events, while shaping the academy’s efforts to grow the sport and bring communities together.',
        'Having played badminton since the age of seven, Chin An was the key player at Raffles Institution and later captained the NUS Badminton Team, while also representing Singapore at several overseas tournaments. Known for his technical and skilful playing style, he competed at a high level locally in singles before developing strong proficiency in mixed doubles.',
        'Chin An believes that strong foundations and the right skills are essential to the development of every player. Shaped by his own journey, he hopes to make quality badminton experiences accessible while encouraging players to enjoy learning and progressing through the sport.',
        'Beyond the court, he drives Élever Badminton’s corporate and community initiatives, creating opportunities for people to connect through sport and building a stronger community around the game.'
      ],
      achievements: [
        'Former Team Captain of NUS Badminton',
        'Top 8 | National Open Championships 2020 Men’s Singles and Mixed Doubles',
        'Champion | CSC-Li-Ning Age Group Badminton Tournament 2013 Boys’ Singles and Boys’ Doubles 17 & Under',
        'Top 8 | Li-Ning Singapore Youth International Series 2013 Boys’ Singles U17',
        'Multiple Gold in National ‘A’, ‘B’ and ‘C’ Divisions Boys’ Team Event'
      ],
      profilePage: false
    },
    {
      slug: 'ong-keng-yang', name: 'Ong Keng Yang', photo: 'assets/img/coaches/ong-keng-yang.jpg',
      role: 'Performance Manager · Strength & Conditioning Coach', cert: '', group: 'team',
      certifications: [
        { name: 'ASCA Level 1', href: 'https://www.strengthandconditioning.org/courses-accreditation/level-01' },
        { name: 'Level 1 Sports Trainer', href: 'https://sma.org.au/safer-sport-courses/level-1-sports-trainer/' }
      ],
      coaching: ['Emergence', 'Elite'], languages: ['English', 'Mandarin'],
      shortBio: "Keng Yang is the Performance Manager and Lead of Strength & Conditioning (S&C) at Élever Badminton, where he oversees the academy's physical development programmes and works closely with Technical Director Kean Hean to maximise player performance through evidence-based training.",
      bio: [
        "Keng Yang is the Performance Manager and Lead of Strength & Conditioning (S&C) at Élever Badminton, where he oversees the academy's physical development programmes and works closely with Technical Director Kean Hean to maximise player performance through evidence-based training.",
        "A graduate of Nanyang Technological University in Sports Science and Management, Keng Yang also serves as the Strength & Conditioning Coach for Singapore's National Team and National Training Squad at the High Performance Sport Institute. Working alongside the country's top badminton athletes gives him first-hand insight into the physical standards and demands of elite competition.",
        "This unique experience enables Élever Badminton to bring national-level sports science and training methodologies directly to its players. Aspiring athletes benefit from structured physical development, performance testing and conditioning programmes aligned with the expectations of Singapore's high-performance pathway, providing a distinct advantage for those working towards national selection.",
        'Known for his calm demeanour and analytical, research-driven approach, Keng Yang is passionate about helping players of all ages build strength, resilience and confidence. He is committed to making elite sports science accessible, empowering every athlete to maximise performance, reduce injury risk and reach their full potential.'
      ],
      achievements: ['Graduate of Nanyang Technological University in Sports Science and Management', "Strength & Conditioning Coach for Singapore's National Team and National Training Squad"],
      profileGallery: {
        heading: 'Building Stronger Players',
        photos: [
          {
            src: 'assets/img/coaches/ong-keng-yang-training-1.jpg', width: 1600, height: 1066,
            alt: 'Ong Keng Yang guiding two junior players through a movement drill with a training hoop'
          },
          {
            src: 'assets/img/coaches/ong-keng-yang-training-2.jpg', width: 1066, height: 1600,
            alt: 'Ong Keng Yang guiding a junior player through a training drill'
          }
        ]
      }
    },
    {
      slug: 'shawn-wong', name: 'Shawn Wong', photo: 'assets/img/coaches/shawn-wong.jpg',
      role: 'Senior Coach', cert: 'BWF Level 1', group: 'team',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Exploration', 'Essentials'], languages: ['English', 'Mandarin'],
      shortBio: 'Shawn is a Senior Coach at Élever Badminton, bringing over 25 years of coaching experience across schools, recreational programmes, and competitive youth development.',
      bio: [
        'Shawn is a Senior Coach at Élever Badminton, bringing over 25 years of coaching experience across schools, recreational programmes, and competitive youth development.',
        "Throughout his career, Shawn has guided players from complete beginners to championship-winning school teams. Since 2010, he has led Singapore Chinese Girls' School to multiple National School Games titles across the Junior and Senior divisions, while also coaching at Rosyth, Montfort Secondary, and Presbyterian High. His extensive experience has helped countless young athletes build strong technical foundations and achieve success at both the Zonal and National levels.",
        "As the lead coach for Élever Badminton's Exploration and Essentials programmes, Shawn specialises in shaping every child's first experience with badminton. Renowned for his calm authority and fatherly approach, he creates a positive learning environment where young beginners feel supported, motivated, and excited to learn. Beyond developing strong fundamentals, Shawn places great emphasis on character development, using sport to instill discipline, resilience, respect, and confidence that extends well beyond the court.",
        "As a father of two, Shawn shares Élever Badminton's mission of helping every child develop not only as a badminton player, but also as a confident individual with a lifelong love for the game."
      ],
      achievements: ['Over 25 years of coaching experience', "Led Singapore Chinese Girls' School to multiple National School Games titles", 'Coached at Rosyth, Montfort Secondary, and Presbyterian High']
    },
    {
      slug: 'joel-koh', name: 'Joel Koh', photo: 'assets/img/coaches/joel-koh.png',
      role: 'Specialist Coach', cert: '', group: 'team',
      certifications: [],
      coaching: [], languages: [],
      shortBio: "Joel is a Specialist Coach at Élever Badminton, bringing first-hand experience from Singapore's National Team and years of competing on the international stage.",
      bio: [
        "Joel is a Specialist Coach at Élever Badminton, bringing first-hand experience from Singapore's National Team and years of competing on the international stage.",
        "Specialising in men's singles, Joel has represented Singapore at numerous prestigious competitions, including the Youth Olympic Games, Thomas Cup and multiple editions of the SEA Games. A four-time SEA Games bronze medallist, he was also part of the team that secured Singapore's historic bronze medal at the 2022 Badminton Asia Team Championships.",
        'Having recently transitioned from his national team career into coaching, Joel brings a contemporary understanding of high-performance badminton to the academy. Drawing on his experience as an international athlete, he aims to help players refine their technical execution, develop greater tactical awareness and better understand the demands of competitive badminton.',
        'Aligned with Élever Badminton’s philosophy of purposeful progression, Joel brings a valuable perspective to player development, bridging the gap between training and competitive performance.'
      ],
      achievements: ['Former Singapore National Team Athlete', 'Four-time SEA Games Bronze Medallist', 'Bronze Medallist at the 2022 Badminton Asia Team Championships', 'Represented Singapore at the 2018 Youth Olympic Games']
    },
    {
      slug: 'torance-jng', name: 'Torance Jng', photo: 'assets/img/coaches/torance-jng.jpg',
      role: 'Development Coach', cert: 'BWF Level 1', group: 'team',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Exploration', 'Essentials'], languages: ['English', 'Mandarin'],
      shortBio: "Torance is a Development Coach at Élever Badminton, bringing over eight years of elite competitive experience to the court and representing the highest standard of his generation's badminton talent.",
      bio: [
        "Torance is a Development Coach at Élever Badminton, bringing over eight years of elite competitive experience to the court and representing the highest standard of his generation's badminton talent.",
        'Having honed his foundation at the Singapore Sports School, Torance rapidly progressed to the National Intermediate Squad, where he trained and competed from 2016 to 2019. As an ex-national player, he has amassed an impressive portfolio of achievements, including capturing an international title. His journey from a dedicated national athlete to a coach speaks volumes about the relentless hard work and discipline required to succeed on the international stage.',
        'As a coach, Torance is known for his stoicism and calm demeanour, which makes him highly approachable and well-liked among his students. He creates a supportive yet challenging environment that encourages players to be braver and more aggressive in their gameplay. Beyond technical execution, Torance imparts crucial real-life competitive skills - teaching his students how to thrive under pressure, mentally prepare for tournaments, and structure their training so they improve safely and consistently.',
        'Sharing Élever Badminton’s vision of purposeful training, Torance brings the mindset of a champion and the discipline of a seasoned competitor to every class, ensuring his students develop both the strategic fitness and the resilience needed to succeed.'
      ],
      achievements: ['Former National Intermediate Squad player', 'Trained and competed with the National Intermediate Squad from 2016 to 2019', 'International title winner']
    },
    {
      slug: 'lim-su-qi', name: 'Lim Su Qi', photo: 'assets/img/coaches/lim-su-qi.jpg',
      role: 'Development Coach', cert: 'BWF Level 1', group: 'team',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Exploration', 'Essentials'], languages: ['English', 'Mandarin'],
      shortBio: 'Su Qi is a Development Coach at Élever Badminton, drawing on over 14 years of elite competitive experience and more than five years of dedicated coaching to shape the next generation of young athletes.',
      bio: [
        'Su Qi is a Development Coach at Élever Badminton, drawing on over 14 years of elite competitive experience and more than five years of dedicated coaching to shape the next generation of young athletes.',
        'A former Singapore National Team athlete, Su Qi specialised in the doubles event and has proudly represented the nation on major international stages. Her notable appearances include the Badminton Asia Team Championship 2024, the ASEAN School Games 2019, and reaching the Top 16 in the Women’s Doubles at the World University Games 2023. Her extensive track record features a Women’s Doubles Championship title at the Bravesword Series 2022, a runner-up finish at the Singapore National Open Championship 2024, and consistent podium finishes across numerous national and international youth challenges. Today, she remains a formidable competitor in the local circuit, actively playing for the SIM Women’s Team and securing top placement in both SUNIG and IVP competitions.',
        'Equipped with BWF Level 1 certification, Su Qi brings a wealth of grassroots and academy experience. As she continues to bridge her professional playing career with coaching, she serves as a passionate advocate for women in sports, actively working to inspire change and cultivate the next generation of female badminton players in Singapore.',
        'Her coaching philosophy is built on the belief that nurturing a champion takes time, patience and deep trust. On the court, Su Qi is celebrated for her unmatched ability to command a session with warmth and unwavering authority. Using her playful nature to make young students feel at ease, she also knows exactly when to flip the switch - seamlessly turning up the intensity and demanding that her students push their limits. Deeply aligned with Élever Badminton’s mission of holistic development, Su Qi ensures her students develop focus, discipline and profound self-belief.'
      ],
      achievements: ['Former Singapore National Team athlete', 'Badminton Asia Team Championship 2024 representative', 'ASEAN School Games 2019 representative', 'Top 16 in Women’s Doubles at the World University Games 2023', 'Women’s Doubles Champion at the Bravesword Series 2022', 'Runner-up at the Singapore National Open Championship 2024']
    },
    {
      slug: 'grace-tan', name: 'Grace Tan', photo: 'assets/img/coaches/grace-tan.jpg',
      role: 'Development Coach', cert: 'BWF Level 1', group: 'team',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Exploration', 'Essentials'], languages: ['English', 'Mandarin'],
      shortBio: 'Grace is a Development Coach at Élever Badminton, drawing on over 13 years of competitive experience including her time in the National Intermediate Squad.',
      bio: [
        'Grace is a Development Coach at Élever Badminton, drawing on over 13 years of competitive experience including her time in the National Intermediate Squad.',
        'Having first picked up a racket in Primary 3, Grace rose through the ranks to the National Intermediate Squad, earning podium finishes throughout her school years. A true all-rounder, she has claimed local podium finishes across women’s singles, women’s doubles, and mixed doubles, and finished among the Top 8 at the Asian University Badminton Championship - a testament to her versatility across every discipline of the game.',
        'Now in her third year of coaching, Grace specialises in introducing children to badminton - shaping every beginner’s very first experience of the sport. Known for her carefree, approachable, and fun-loving nature, she brings something no amount of tenure can teach: she remembers exactly what it feels like to be a young beginner herself. To her students, Grace is less of a coach and more of a friend - someone they trust, listen to, and genuinely enjoy learning from.',
        'Deeply aligned with Élever Badminton’s mission of holistic development, Grace is dedicated to helping every child fall in love with the sport from their very first lesson - and grow in confidence both on and off the court.'
      ],
      achievements: ['Former National Intermediate Squad player', 'Local podium finisher across women’s singles, women’s doubles, and mixed doubles', 'Top 8 at the Asian University Badminton Championship']
    },
    {
      slug: 'hassan', name: 'Hassan', photo: 'assets/img/coaches/hassan.jpg',
      role: 'Development Coach', cert: 'BWF Level 1', group: 'team',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Essentials'], languages: ['English', 'Malay'],
      shortBio: 'Hassan is a Development Coach at Élever Badminton, bringing 16 years of coaching experience - a journey he turned into his full-time calling in 2023.',
      bio: [
        'Hassan is a Development Coach at Élever Badminton, bringing 16 years of coaching experience - a journey he turned into his full-time calling in 2023.',
        'Hassan’s love for badminton began at 13, and by 15 he was representing his school. A familiar face on Singapore’s community tournament circuit - including the Cheers, Berita Harian, and Temasya tournaments - he still travels overseas for friendly matches with other clubs and keeps playing competitively to keep up with the modern game. His belief is simple: to coach today’s players well, he must never stop being one.',
        'On court, Hassan is known for his patience and his natural way with kids. His coaching follows a clear progression - basics, consistency, then the extras. He specialises in guiding drills and challenging intermediate players with realistic, match-like training - meeting every student exactly where they are.',
        'Sharing Élever Badminton’s mission of helping every player build strong fundamentals and a lifelong love for the game, Hassan is committed to giving each student the foundation they need to grow - one consistent step at a time.'
      ],
      achievements: ['16 years of coaching experience', 'Competitive player on Singapore’s community tournament circuit']
    },
    {
      slug: 'jaren-ong', name: 'Jaren Ong', photo: 'assets/img/coaches/jaren-ong.jpg',
      role: 'Development Coach', cert: 'BWF Level 1', group: 'team',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Essentials', 'Emergence'], languages: ['English', 'Mandarin'],
      shortBio: 'Jaren is a Development Coach at Élever Badminton, bringing five years of coaching experience across more than a dozen of schools, academies and clubs in Singapore - a coaching journey that never stops evolving since he began at just 16.',
      bio: [
        'Jaren is a Development Coach at Élever Badminton, bringing five years of coaching experience across more than a dozen of schools, academies and clubs in Singapore - a coaching journey that never stops evolving since he began at just 16.',
        'Since then, he has prepared school teams for the National School Games and trained national deaf players with the Singapore Deaf Sports Association in preparation for the 2022 ASEAN Games. A four-year National School Games competitor himself, Jaren understands exactly what his students experience on court - because he has lived it.',
        'Jaren specialises in singles development, transforming unpolished form, inconsistent shots, and shaky footwork into confident movement and proper technique. For competitive players, he builds rapport with his students and game plans around each student’s strengths and weaknesses - and few things excite him more than watching his strategies work in tournaments. Known for his direct, honest, and results-driven style, Jaren sets high standards; his students may find him fierce at first, but they quickly discover that every session is purposeful, productive and tailored to their age and ability.',
        'One piece of feedback that he gets is that he shows visible improvement in every student he teaches. Deeply aligned with Élever Badminton’s mission of holistic development, he is committed to refining raw talent into confident, capable players who love the game.'
      ],
      achievements: ['Five years of coaching experience across schools, academies, and clubs', 'Prepared school teams for the National School Games', 'Trained national deaf players with the Singapore Deaf Sports Association for the 2022 ASEAN Games']
    },
    {
      slug: 'uzair', name: 'Uzair', photo: 'assets/img/coaches/uzair.jpg',
      role: 'Senior Coach', cert: 'BWF Level 1', group: 'team',
      certifications: [{ name: 'BWF Level 1', href: 'https://development.bwfbadminton.com/coaches/level-1' }],
      coaching: ['Exploration', 'Essentials'], languages: ['English', 'Malay'],
      shortBio: 'Uzair is a Senior Coach at Élever Badminton, bringing over 20 years of coaching experience as a BWF Level 1 Certified Coach.',
      bio: [
        'Uzair is a Senior Coach at Élever Badminton, bringing over 20 years of coaching experience as a BWF Level 1 Certified Coach.',
        'A competitive player for more than 15 years, Uzair is a champion and podium finisher in multiple local tournaments, and has competed internationally at the Morning Cup in Taiwan, in Newcastle, Australia and across Malaysia. Over the past two decades, he has worked extensively with adult recreational and competitive players - giving him a deep understanding of how grown-up learners improve fast.',
        'Uzair’s coaching philosophy is simple: train with purpose, not repetition. Application-based and results-oriented, he focuses on practical improvements that players can feel in their very next match - building smarter players through tactical awareness, mental resilience, and efficient movement, with a constant eye on sustainable progress and injury prevention. Patient, approachable, and relatable, he is known for explaining the why behind every drill, encouraging players to think and decide for themselves on court.',
        'To his students, Uzair is more than a coach - he is a mentor both on and off the court. Sharing Élever Badminton’s belief that quality coaching is for every player, whatever their age or stage, he is dedicated to helping adults improve with confidence and rediscover the joy of the game.'
      ],
      achievements: ['Over 20 years of coaching experience', 'More than 15 years as a competitive player', 'Champion and podium finisher in multiple local tournaments', 'International competition experience in Taiwan, Australia, and Malaysia']
    },
    {
      slug: 'elsa-lai', name: 'Elsa Lai', photo: 'assets/img/coaches/elsa-lai.jpg',
      role: 'Development Coach', cert: '', group: 'team',
      certifications: [],
      coaching: ['Exploration'], languages: ['English', 'Mandarin'],
      shortBio: 'Elsa is a Development Coach at Élever Badminton, bringing a decade of elite competitive experience as a former Singapore National player.',
      bio: [
        'Elsa is a Development Coach at Élever Badminton, bringing a decade of elite competitive experience as a former Singapore National player.',
        'Over a 10-year playing career, Elsa competed on some of badminton’s biggest stages - representing Singapore at the SEA Games 2023 and the Uber Cup 2024, and taking on the world’s best young talents at the World Junior Championship in 2022 and 2023. Having progressed from the junior circuit to the senior international stage, she understands firsthand every step of the journey her young students are just beginning.',
        'As a coach, Elsa specialises in building strong foundations - the footwork and fundamental skills every great player is built upon. Empathetic, patient, and nurturing, she believes no child is ever “unable” to learn a skill - only that the right way to teach it hasn’t been found yet. When a student struggles, she works with them, adjusting and problem-solving together until it clicks. For Elsa, badminton is a source of fun and self-expression for every player, while instilling the life lessons and discipline that shape character.',
        'As one of the newest female coaches to join the Élever Badminton Family, Elsa is proud to be a role model for the next generation of girls in the sport. Above all, she hopes her students know she cares for them as individuals - not just as players. Deeply aligned with Élever Badminton’s mission of holistic development, she is dedicated to nurturing confident, disciplined, and happy athletes who love the game as much as she does.'
      ],
      achievements: ['Former Singapore National player', 'SEA Games 2023 representative', 'Uber Cup 2024 representative', 'World Junior Championship 2022 and 2023 representative']
    },
    {
      slug: 'estelle-ng', name: 'Estelle Ng', photo: 'assets/img/coaches/estelle-ng.png',
      role: 'Development Coach', cert: '', group: 'team',
      certifications: [],
      coaching: [], languages: [],
      shortBio: 'Estelle is a Development Coach at Élever Badminton, bringing competitive playing experience and a passion for player development to the academy.',
      bio: [
        'Estelle is a Development Coach at Élever Badminton, bringing competitive playing experience and a passion for player development to the academy.',
        'Having represented Temasek Polytechnic as team captain, Estelle developed her leadership skills both on and off the court, guiding her team to a second-place finish at the 2023/2024 Polytechnic-ITE (POL-ITE) Games. She continued her competitive journey with the Singapore Institute of Management (SIM), achieving a second-place finish at the 2026 Singapore University Games (SUniG).',
        'Coaching since 2024, Estelle draws on her experiences as a competitive player and team leader to help students build strong foundations, develop confidence and grow their appreciation for the sport. Her experience in balancing competitive badminton with her studies brings a relatable perspective to the development of young athletes.'
      ]
    },
    {
      slug: 'thong-kin-yu', name: 'Thong Kin Yu', photo: 'assets/img/coaches/thong-kin-yu.jpg',
      role: 'Development Coach', cert: '', group: 'team',
      certifications: [],
      coaching: ['Exploration', 'Essentials'], languages: ['English', 'Mandarin'],
      shortBio: 'Kin Yu is a Development Coach at Élever Badminton and a competitive player with the SMU badminton team, bringing seven years of playing experience.',
      bio: [
        'Kin Yu is a Development Coach at Élever Badminton and a competitive player with the SMU badminton team, bringing seven years of playing experience.',
        'Kin Yu’s badminton journey began at six years old - running around the court, dragging his racket along the concrete floor, simply because it was fun. That joy never left. He began formal training in Secondary 1, finished second at the Tampines Meridian Age Group Tournament 2018 (U17), and today represents Singapore Management University’s competitive badminton team.',
        'Friendly and patient, Kin Yu builds every session on strong fundamentals - taking the time to make sure each student truly masters them before moving on to the next complex skill. As an active player himself, he loves getting on court and doing drills alongside his students, striving to make every training session a fun and fresh experience.',
        'Sharing Élever Badminton’s mission of helping every child develop as a player and as a confident individual with a lifelong love of the game, Kin Yu hopes every student discovers the same joy he first found as a six-year-old with a racket in hand.'
      ],
      achievements: ['Competitive player with the SMU badminton team', 'Second at the Tampines Meridian Age Group Tournament 2018 (U17)']
    },
    {
      slug: 'robin-chio', name: 'Robin Chio', photo: 'assets/img/coaches/robin-chio.jpg',
      role: 'Development Coach', cert: '', group: 'hidden',
      certifications: [],
      coaching: ['Exploration', 'Essentials'], languages: ['English'],
      bio: ['To be added'],
      placeholder: true,
      profilePage: false
    },
    {
      slug: 'ryan-lim', name: 'Ryan Lim', photo: 'assets/img/coaches/ryan-lim.jpg',
      role: 'Assistant Coach', cert: '', group: 'hidden',
      certifications: [],
      coaching: ['Exploration'], languages: ['English'],
      shortBio: 'Ryan is an Assistant Coach at Élever Badminton, guided by a simple belief: no two students learn the same way.',
      bio: [
        'Ryan is an Assistant Coach at Élever Badminton, guided by a simple belief: no two students learn the same way.',
        'Having picked up badminton at 13 and spent four years competing, Ryan knows what it’s like to learn the sport from scratch - and he brings that understanding into every class. Coaching under the guidance of Élever Badminton’s senior coaching team, he adapts his approach to suit each student, making sure every player builds solid foundations before moving on to more advanced skills.',
        'Ryan especially enjoys coaching doubles and young beginners. He keeps drills within each student’s skill level - challenging enough that they always learn something new, yet achievable enough that they never lose confidence. Easygoing, friendly, and strict when it counts, he creates a relaxed environment where young players feel comfortable trying, failing and trying again.',
        "Bringing Élever Badminton’s belief that quality coaching should be within every child's reach into every session, Ryan is committed to helping every beginner grow in both skill and self-belief."
      ],
      achievements: ['Four years of competitive playing experience']
    },
    {
      slug: 'jaden-chiang', name: 'Jaden Chiang', photo: 'assets/img/coaches/jaden-chiang.jpg',
      role: 'Assistant Coach', cert: '', group: 'hidden',
      certifications: [],
      coaching: ['Exploration'], languages: ['English', 'Mandarin'],
      shortBio: 'Jaden is an Assistant Coach at Élever Badminton, bringing over seven years of playing experience and an active competitor still climbing the ranks of Singapore’s tertiary badminton scene.',
      bio: [
        'Jaden is an Assistant Coach at Élever Badminton, bringing over seven years of playing experience and an active competitor still climbing the ranks of Singapore’s tertiary badminton scene.',
        'Jaden picked up his first racket at 13 - later than most competitive players - yet within four years of training, he earned his place representing ITE at the IVP Games 2025 and Singapore Polytechnic at the POL-ITE Games 2026. His journey from late starter to tertiary-level competitor is proof of what discipline, resilience, and the right attitude can achieve - the very values he now instils in his students.',
        'Coaching under the guidance of Élever Badminton’s senior coaching team, Jaden specialises in footwork - the foundation he believes every great player is built on. His style is patient but firm; he gives every player the time they need to learn, while holding them to a standard that builds strong fundamentals, confidence, and commitment. He knows exactly what it feels like to learn the game today, and his students feel that understanding in every session.',
        'Bringing Élever Badminton’s belief that quality coaching should be the way to reach every child’s potential in every session, Jaden is committed to growing alongside his students and helping them build strong foundations - for the game, and for life.'
      ],
      achievements: ['Over seven years of playing experience', 'Represented ITE at the IVP Games 2025', 'Represented Singapore Polytechnic at the POL-ITE Games 2026']
    }
  ];

  /* ---------------------------------------------------------------
     DEVELOPMENT PATHWAYS — Exploration, Essentials, Emergence, Elite
     ---------------------------------------------------------------
     Copy is transcribed verbatim from the Google Doc
     "EB Website for Dom" -> tab "Write-ups for Development Pathways",
     including its capitalisation and paragraph breaks. Each stage is:
        headline -> hook (optional) -> body
     The doc's closing pointer line ("Recommended progression into
     ESSENTIALS.", "Step into your full potential.", ...) was dropped at
     the client's request (Aug 2026) — the arrows between the cards carry
     the progression now.
     Age ranges, ability levels and grading checkpoints are still to be
     decided — they are deliberately not stated here rather than guessed.
     `photo` is the brand-tinted portrait Élever supplied for each stage;
     regenerate from "assets/img/Photos/Regular Classes/" with:
         bash tools/build-class-photos.sh
     --------------------------------------------------------------- */
  var PATHWAYS = [
    {
      key: 'exploration', name: 'Exploration', num: '01',
      photo: 'assets/img/classes/exploration.jpg',
      photoAlt: 'A beginner holding her racket up at the start of an Exploration session',
      headline: 'DISCOVER THE GAME. EXPERIENCE \u00c9LEVER.',
      hook: 'New to badminton? Start here.',
      body: 'EXPLORATION is our entry programme for new students. It introduces badminton in a safe, engaging, and structured environment, helping players build confidence while experiencing \u00c9lever Badminton\u2019s coaching approach.',
      cta: { label: 'View our camps', href: 'camps.html' }
    },
    {
      key: 'essentials', name: 'Essentials', num: '02',
      photo: 'assets/img/classes/essentials.jpg',
      photoAlt: 'A junior player watching the shuttle onto his racket face',
      headline: 'BUILD THE FOUNDATION. MASTER THE BASICS.',
      hook: 'Ready to take your game further?',
      body: 'ESSENTIALS is designed for players who have grasped the basics and are ready to strengthen their foundations. The programme focuses on solid footwork, proper grips, and reliable technique, helping players play with confidence and consistency.',
      cta: { label: 'Find an Essentials class', href: 'classes.html#locations' }
    },
    {
      key: 'emergence', name: 'Emergence', num: '03',
      photo: 'assets/img/classes/emergence.jpg',
      photoAlt: 'A player reaching full stretch for an overhead shot',
      headline: 'REFINE YOUR SKILLS. RAISE YOUR GAME.',
      hook: 'Take it to the next level.',
      body: 'EMERGENCE helps players move beyond the basics and explore the tactical side of the game. Through structured drills, guided match scenarios, and focused coaching, players develop greater consistency, strategic thinking, and adaptability on court.',
      cta: { label: 'Find an Emergence class', href: 'classes.html#locations' }
    },
    {
      key: 'elite', name: 'Elite', num: '04',
      photo: 'assets/img/classes/elite.jpg',
      photoAlt: 'An Élever player in a Singapore jersey mid-rally at a tournament',
      headline: 'PERFORM WITH PURPOSE. COMPETE WITH CONFIDENCE.',
      hook: '',
      body: 'For athletes aiming to reach their highest potential, ELITE focuses on advanced skills, tactical understanding, mental preparation, and competitive performance. Players experience high-intensity training, match simulations, and individualised guidance to maximise growth and readiness for tournaments.',
      cta: { label: 'Enquire about Elite', href: 'https://wa.me/6589214221?text=Hi%2C%20I%20am%20interested%20in%20the%20Elite%20programme%20with%20%C3%89lever%20Badminton%20and%20would%20like%20to%20enquire%20more.%20Please%20let%20me%20know%20if%20there\'s%20availability.%20Thank%20you!' }
    }
  ];

  /* ---------------------------------------------------------------
     REGULAR CLASS SCHEDULE
     level: 'Essentials' | 'Emergence' | 'Adults'
     status: 'Available' when a class has slots
     --------------------------------------------------------------- */
  var CLASSES = [
    { venueId: 'sbhaljunied', venue: 'Singapore Badminton Hall', area: 'Aljunied', region: 'East', addr: '1 Lorong 23 Geylang, S388352', mrt: 'Aljunied', lat: 1.313938, lng: 103.880708, book: 'https://wa.me/6589214221', sessions: [ { day: 'Friday', time: '16:00 - 18:00', level: 'Essentials' } ] },
    { venueId: 'sbstadium', venue: 'Singapore Badminton Stadium', area: 'Aljunied', region: 'East', addr: '100 Guillemard Road, S399718', mrt: 'Aljunied', lat: 1.309908, lng: 103.881842, book: 'https://wa.me/6589214221', sessions: [ { day: 'Monday', time: '20:00 - 22:00', level: 'Adults' }, { day: 'Saturday', time: '14:00 - 16:00', level: 'Adults' }, { day: 'Saturday', time: '16:00 - 18:00', level: 'Essentials' }, { day: 'Sunday', time: '09:00 - 11:00', level: 'Essentials' }, { day: 'Sunday', time: '11:00 - 13:00', level: 'Essentials' } ] },
    { venueId: 'scgs', venue: 'Singapore Chinese Girls’ School', area: 'Novena', region: 'Central', addr: '190 Dunearn Road, S309437', mrt: 'Novena', lat: 1.320634, lng: 103.828165, book: 'https://wa.me/6589214221', sessions: [ { day: 'Tuesday', time: '20:00 - 22:00', level: 'Adults' }, { day: 'Sunday', time: '15:00 - 17:00', level: 'Essentials' } ] },
    { venueId: 'sbhexpo', venue: 'SBH East Coast @ Expo', area: 'Expo', region: 'East', addr: 'Singapore Expo, 1 Expo Drive, S486150', mrt: 'Expo', lat: 1.334402, lng: 103.96036, book: 'https://wa.me/6589214221', sessions: [ { day: 'Saturday', time: '10:00 - 12:00', level: 'Essentials' }, { day: 'Saturday', time: '15:00 - 17:00', level: 'Essentials' }, { day: 'Sunday', time: '14:00 - 16:00', level: 'Essentials' }, { day: 'Sunday', time: '15:00 - 17:00', level: 'Emergence' } ] },
    { venueId: 'wyse', venue: 'Wyse Active Hub', area: 'Jurong', region: 'West', addr: '1 Venture Avenue, #03-01 Perennial Business City, S608521', mrt: 'Jurong East', lat: 1.331865, lng: 103.744882, book: 'https://wa.me/6589214221', sessions: [ { day: 'Saturday', time: '15:00 - 17:00', level: 'Essentials' }, { day: 'Sunday', time: '09:00 - 11:00', level: 'Emergence' } ] },
    { venueId: 'fernvale', venue: 'Fernvale Village', area: 'Sengkang', region: 'North-East', addr: '61 Fernvale Link, S799956', mrt: 'Layar LRT', lat: 1.396193, lng: 103.878618, book: 'https://wa.me/6589214221', sessions: [ { day: 'Tuesday', time: '16:00 - 18:00', level: 'Essentials' }, { day: 'Thursday', time: '16:00 - 18:00', level: 'Essentials' }, { day: 'Saturday', time: '10:00 - 12:00', level: 'Essentials' }, { day: 'Saturday', time: '13:00 - 15:00', level: 'Essentials' }, { day: 'Saturday', time: '15:00 - 17:00', level: 'Essentials' }, { day: 'Saturday', time: '15:00 - 18:00', level: 'Emergence' }, { day: 'Sunday', time: '11:00 - 13:00', level: 'Essentials' }, { day: 'Sunday', time: '13:00 - 15:00', level: 'Essentials' } ] },
    { venueId: 'cantonment-primary', venue: 'Cantonment Primary School', area: 'Cantonment', region: 'Central', addr: '1 Cantonment Close, S088256', mrt: 'Cantonment', lat: 1.275473, lng: 103.839963, book: 'https://wa.me/6589214221', sessions: [ { day: 'Sunday', time: '09:00 - 11:00', level: 'Essentials' } ] },
    { venueId: 'braddell-heights', venue: 'Braddell Heights CC', area: 'Serangoon', region: 'Central', addr: '50 Serangoon Avenue 2, S556129', mrt: 'Serangoon', lat: 1.35169, lng: 103.870409, book: 'https://wa.me/6589214221', sessions: [ { day: 'Monday', time: '15:30 - 17:30', level: 'Essentials' }, { day: 'Tuesday', time: '15:30 - 17:30', level: 'Essentials' } ] }
  ];

  /* ---------------------------------------------------------------
     CAMPS — Exploration holiday camps
     Set  upcoming: []  when nothing is on sale; the page then shows
     the waitlist capture instead of a registration card.

     `gallery.photos` are filenames only — CAMP_PHOTO_BASE (full size, used
     in the lightbox) and CAMP_THUMB_BASE (grid thumbnails) supply the
     directories, so both sets stay in sync. Regenerate both from the
     originals in assets/img/Photos/Camps/ with:
         bash tools/build-camp-photos.sh
     then check the numbering here still matches.
     --------------------------------------------------------------- */
  var CAMP_PHOTO_BASE = 'assets/img/camps/';
  var CAMP_THUMB_BASE = 'assets/img/camps/thumb/';

  var CAMPS = {
    upcoming: [],

    /* One rolling gallery of past camps rather than one per occasion — the
       camps run to the same shape every holiday, so they read as a single
       set. `alt` is per photo because a gallery of children deserves real
       alternative text, not "camp photo 3". */
    gallery: {
      title: 'Élever Exploration camps',
      /* Order is deliberate, not the export order: the first photo leads the
         mosaic at twice the size, so the action shots run ahead of the two
         group photos. `alt` is index-matched to `photos`. */
      photos: [
        'camp-5.jpg', 'camp-7.jpg', 'camp-2.jpg', 'camp-3.jpg',
        'camp-1.jpg', 'camp-6.jpg', 'camp-4.jpg'
      ],
      alt: [
        'A camper lunging low for a shot, laughing',
        'A camper following through on a forehand as the shuttle leaves the racket',
        'Campers sprinting through a warm-up across the court',
        'A coach demonstrating a forehand to two campers',
        'Campers lined up along the net working through a rally drill with their coach',
        'A camp group standing arms-folded on court with their coach',
        'A camp group photographed on court with their coaches and rackets'
      ]
    }
  };

  /* ---------------------------------------------------------------
     EVENTS — the service line we deliver for other organisations
     type: 'carnival' | 'clinic' | 'competition'
     --------------------------------------------------------------- */
  var EVENT_TYPES = [
    {
      key: 'carnival', name: 'Carnivals', num: '01',
      tagline: 'Bring people together through badminton.',
      what: 'From community celebrations to brand activations, we create high-energy experiences that give everyone a reason to get involved, whether they play badminton or not.',
      idealFor: ['Community Events', 'Brand Activations', 'Family Days'],
      handle: ['Concept & Programming', 'Games & Activations', 'Clinics & Masterclasses', 'Athlete & Partner Engagement', 'Event Operations']
    },
    {
      key: 'clinic', name: 'Clinics', num: '02',
      tagline: 'More than a one-size-fits-all coaching session.',
      what: 'We design each clinic around your audience and objectives, from first-time players learning the fundamentals to experienced players sharpening specific aspects of their game.',
      idealFor: ['Corporates', 'Schools', 'Communities', 'Brands'],
      handle: ['Programme Design', 'Skill-Level Segmentation', 'Professional Coaches', 'Specialised Clinics & Masterclasses', 'Multi-Sport Programmes']
    },
    {
      key: 'competition', name: 'Competitions', num: '03',
      tagline: 'You bring the players. We\u2019ll run the show.',
      what: 'From friendly corporate tournaments to large-scale competitions, we design the format and manage the moving parts required to keep players, matches and courts running smoothly.',
      idealFor: ['Corporate Sports Days', 'Community Tournaments', 'Private Competitions'],
      handle: ['Format & Scheduling', 'Registration', 'Certified Officials', 'Match & Results Management', 'Court & Player Coordination']
    }
  ];

  /* All-in-one suite of event management services.
     Not rendered right now — the "Service provided" section was removed from
     events.html in Aug 2026. Kept here so it is easy to bring back. */
  var EVENT_SERVICES = [
    { title: 'Plan', copy: 'Format, run sheet and court flow.' },
    { title: 'Run', copy: 'Coaches, marshals and hosting.' },
    { title: 'Equip', copy: 'Rackets, shuttles, stations and prizes.' },
    { title: 'Score', copy: 'Draws, fixtures, leaderboards and results.' }
  ];

  /* `when` / `time` / `where` render as the card's detail lines. `map` is
     optional — supply it and the venue name becomes a Google Maps link.
     The "Client:" line was dropped at the client's request (Sep 2026).

     `type` takes either one name or a list. A list renders as one chip per
     type and, once the event moves down to EVENT_SHOWCASE, files it under
     every one of those filters in Past Events (client, Sep 2026). */
  var EVENTS_UPCOMING = [];

  /* Previous events, grouped by pillar.
     Not rendered right now — the "Previously" log was removed from
     events.html in Aug 2026. Kept here so it is easy to bring back. */
  var EVENTS_PAST = {
    carnival: [
      { title: 'Joo Chiat Badminton Carnival 2026', when: '23 May 2026', where: 'St. Patrick’s School' },
      { title: 'ÉB @ KFF Singapore Badminton Open 2025', when: '30 May – 1 Jun 2025', where: 'OCBC Square' }
    ],
    clinic: [
      { title: 'ASICS Badminton Summit 2026', when: '5 Jul 2026', where: 'The Sports Arina @ Jalan Kayu' },
      { title: 'Serangoon-Paya Lebar Badminton Clinic 2026', when: '4 Apr 2026', where: 'Paya Lebar Kovan Community Club' },
      { title: 'Bukit Gombak Sports Clinic 2026', when: '8 Feb 2026', where: 'Hillview Community Club' },
      { title: 'ÉB @ Northbrooks Secondary School', when: '23 Oct 2025', where: 'Northbrooks Secondary School' },
      { title: 'Pesta Sukan Clinic 2025', when: '6 & 10 Jul 2025', where: 'Singapore Badminton Stadium' },
      { title: 'Joo Chiat Badminton Clinic 2025', when: '11 May 2025', where: 'Joo Chiat Community Club' },
      { title: 'Siglap South Badminton Clinic 2025', when: '10 May 2025', where: 'Siglap South Community Centre' },
      { title: 'Bukit Gombak Sports Clinic 2025', when: '26 Jan 2025', where: 'Hillview Community Club' },
      { title: 'Kolam Ayer Badminton Clinic 2024', when: '23 Nov 2024', where: 'Kolam Ayer Community Club' },
      { title: 'Paya Lebar Badminton Clinic 2024', when: '18 May 2024', where: 'Paya Lebar Kovan Community Club' }
    ],
    competition: []
  };

  /* EVENT_SHOWCASE photos are filenames only. `type` takes one name or a list —
     a list files the event under each of those Past Events filters. `eventPhotoBase` (full size,
     used in the lightbox) and `eventThumbBase` (grid thumbnails) supply the
     directories, so both sets stay in sync. Regenerate both from the
     originals in assets/img/Photos/Events/ with:
         bash tools/build-event-photos.sh

     Optional fields flesh out an entry when the story is worth telling
     (client, Sep 2026). Any can be omitted and the detail overlay simply
     drops it:
       description — one short paragraph on what the day was.
       services    — a list of what Élever provided end to end.
       partners    — partner names with an optional supplied logo.
       sponsors    — same shape as partners, rendered below them in a
                     smaller row; a sponsor that is also a standing partner
                     points at the one export rather than a second copy.
     An earlier `insta` embed was dropped in Sep 2026 — the reel took up too
     much room next to the photo gallery. */
  var EVENT_PHOTO_BASE = 'assets/img/events/';
  var EVENT_THUMB_BASE = 'assets/img/events/thumb/';

  var EVENT_SHOWCASE = [
    {
      title: 'SingHealth President’s Challenge Sports Day 2026',
      type: ['Competition', 'Clinic'],
      when: '5 Sep 2026',
      where: 'Our Tampines Hub',
      slug: 'singhealth-sports-day-2026',
      description: 'We partnered with SingHealth Community Hospitals to plan and deliver their Badminton & Pickleball corporate competition from concept to event-day execution. From tournament management and certified officials to coaching clinics, our team managed every aspect of the event to create a complete corporate racket sports experience that brought together competitive play, skills development and meaningful team bonding.',
      services: [
        'Tournament Format & Scheduling',
        'Venue & Court Setup',
        'Match Operations & Participant Management',
        'Certified Badminton & Pickleball Umpires',
        'Clinics Programme Planning & Execution',
        'Professional Badminton and Pickleball Coaches',
        'Event Emcee',
        'Backdrop Production & Setup'
      ],
      partners: [
        { name: 'SingHealth Community Hospitals', logo: 'assets/img/partners/singhealth-community-hospitals.png' }
      ],
      /* The client-curated source set is numbered in display order; photo 1
         is the selected cover. */
      photos: [
        'singhealth-sports-day-2026-1.jpg',
        'singhealth-sports-day-2026-2.jpg',
        'singhealth-sports-day-2026-3.jpg',
        'singhealth-sports-day-2026-4.jpg',
        'singhealth-sports-day-2026-5.jpg',
        'singhealth-sports-day-2026-6.jpg',
        'singhealth-sports-day-2026-7.jpg',
        'singhealth-sports-day-2026-8.jpg',
        'singhealth-sports-day-2026-9.jpg',
        'singhealth-sports-day-2026-10.jpg',
        'singhealth-sports-day-2026-11.jpg',
        'singhealth-sports-day-2026-12.jpg',
        'singhealth-sports-day-2026-13.jpg',
        'singhealth-sports-day-2026-14.jpg',
        'singhealth-sports-day-2026-15.jpg',
        'singhealth-sports-day-2026-16.jpg',
        'singhealth-sports-day-2026-17.jpg'
      ]
    },
    {
      title: 'ASICS Badminton Summit 2026',
      type: 'Clinic',
      when: '5 Jul 2026',
      where: 'The Sports Arina @ Jalan Kayu',
      slug: 'asics-summit-2026',
      description: 'In celebration of World Badminton Day, we partnered with ASICS to create a one-of-a-kind Badminton Summit, bringing their Speed and Control shoes to life on court. From curating participants to designing targeted badminton drills for each style of play, followed by a yoga session inspired by ASICS’ “Sound Mind, Sound Body” philosophy, we delivered an immersive experience connecting product, performance, community and brand.',
      services: [
        'Event Conceptualisation & Experience Design',
        'Product-Focused Programme Planning and Drill Design',
        'Professional Badminton Coaches & On-Court Facilitation',
        'Participant Curation & Management',
        'Brand & Product Integration',
        'Yoga Programme Coordination'
      ],
      partners: [
        { name: 'ASICS', logo: 'assets/img/partners/asics.png' }
      ],
      photos: [
        'asics-summit-2026-1.jpg',
        'asics-summit-2026-2.jpg',
        'asics-summit-2026-3.jpg',
        'asics-summit-2026-4.jpg',
        'asics-summit-2026-5.jpg',
        'asics-summit-2026-6.jpg',
        'asics-summit-2026-7.jpg',
        'asics-summit-2026-8.jpg',
        'asics-summit-2026-9.jpg',
        'asics-summit-2026-10.jpg',
        'asics-summit-2026-11.jpg',
        'asics-summit-2026-12.jpg'
      ]
    },
    {
      title: 'Joo Chiat Badminton Carnival 2026',
      type: 'Carnival',
      when: '23 May 2026',
      where: 'St. Patrick’s School',
      slug: 'joo-chiat-carnival-2026',
      description: 'Our largest scale event to date, the Joo Chiat Badminton Carnival 2026 was strategically held ahead of the Singapore Badminton Open to build on the excitement surrounding badminton in Singapore. We brought together Guest of Honour Mr Edwin Tong and top national shuttlers Loh Kean Yew, Yeo Jia Min, Wesley Koh and Kubo Junsuke for exhibition matches and autograph sessions. With clinics for all ages, branded game booths supported by our sponsors, and a unique 3v3 tournament to close the day, the carnival offered something for everyone while bringing the community closer to the sport and its biggest names.',
      services: [
        'Event Conceptualisation, Planning & Execution',
        'National Athlete & Guest-of-Honour Engagement',
        'Sponsor Sourcing & Partnership Management',
        'Programme Planning & Participant Experience Design',
        'Exhibition Matches & Autograph Session Management',
        'Branded Activations & Participant Engagement',
        'Tournament Format, Registration & Operations',
        'Crowd Management & On-Site Event Operations'
      ],
      partners: [
        { name: 'People\u2019s Association', logo: 'assets/img/partners/peoples-association.png' },
        { name: 'Joo Chiat Community Sports Network', logo: 'assets/img/partners/joo-chiat-csn.png' },
        { name: 'East Side Best Side', logo: 'assets/img/partners/east-side-best-side.png' }
      ],
      sponsors: [
        { name: '1TCM', logo: 'assets/img/partners/1tcm.png' },
        { name: 'ASICS', logo: 'assets/img/partners/asics.png' },
        { name: 'Cuckoo', logo: 'assets/img/partners/cuckoo.png' },
        { name: 'JK Technology', logo: 'assets/img/partners/jk-technology.png' },
        { name: 'Liang Yi', logo: 'assets/img/partners/liang-yi.png' },
        { name: 'moodytiger', logo: 'assets/img/partners/moodytiger.png' },
        { name: 'noomoo', logo: 'assets/img/partners/noomoo.png' },
        { name: 'Sportsmed', logo: 'assets/img/partners/sportsmed.png' },
        { name: 'The Prime Circle', logo: 'assets/img/partners/the-prime-circle.png' },
        { name: 'Thomson Health', logo: 'assets/img/partners/thomson-health.png' },
        { name: 'Timber Actually', logo: 'assets/img/partners/timber-actually.png' },
        { name: 'Truly Nuts', logo: 'assets/img/partners/truly-nuts.png' },
        { name: 'Wabi Studios', logo: 'assets/img/partners/wabi-studios.png' }
      ],
      photos: [
        'joo-chiat-carnival-2026-1.jpg',
        'joo-chiat-carnival-2026-2.jpg',
        'joo-chiat-carnival-2026-3.jpg',
        'joo-chiat-carnival-2026-4.jpg',
        'joo-chiat-carnival-2026-5.jpg',
        'joo-chiat-carnival-2026-6.jpg',
        'joo-chiat-carnival-2026-7.jpg',
        'joo-chiat-carnival-2026-8.jpg',
        'joo-chiat-carnival-2026-9.jpg',
        'joo-chiat-carnival-2026-10.jpg',
        'joo-chiat-carnival-2026-11.jpg',
        'joo-chiat-carnival-2026-12.jpg',
        'joo-chiat-carnival-2026-13.jpg',
        'joo-chiat-carnival-2026-14.jpg',
        'joo-chiat-carnival-2026-15.jpg',
        'joo-chiat-carnival-2026-16.jpg',
        'joo-chiat-carnival-2026-17.jpg',
        'joo-chiat-carnival-2026-18.jpg'
      ]
    },
    {
      title: 'Serangoon-Paya Lebar Badminton Clinic 2026',
      type: 'Clinic',
      when: '4 Apr 2026',
      where: 'Paya Lebar Kovan Community Club',
      slug: 'serangoon-paya-lebar-clinic-2026',
      description: 'We delivered three consecutive sessions for youths aged 15 to 35 at the Serangoon-Paya Lebar Badminton Clinic 2026, with tailored programmes for different playing levels. Beginners focused on building strong foundations and confidence on court, while experienced players sharpened their doubles skills, positioning and gameplay. Each session was structured to provide purposeful coaching while keeping the experience engaging and enjoyable for all participants.',
      services: [
        'Clinic Programme Planning & Execution',
        'Skill-Level Based Programme Design',
        'Professional Badminton Coaches',
        'Participant Management & On-Site Event Operations'
      ],
      photos: [
        'serangoon-paya-lebar-clinic-2026-1.jpg',
        'serangoon-paya-lebar-clinic-2026-2.jpg',
        'serangoon-paya-lebar-clinic-2026-3.jpg',
        'serangoon-paya-lebar-clinic-2026-4.jpg',
        'serangoon-paya-lebar-clinic-2026-5.jpg',
        'serangoon-paya-lebar-clinic-2026-6.jpg',
        'serangoon-paya-lebar-clinic-2026-7.jpg',
        'serangoon-paya-lebar-clinic-2026-8.jpg',
        'serangoon-paya-lebar-clinic-2026-9.jpg'
      ]
    },
    {
      title: 'Bukit Gombak Sports Clinic 2026',
      type: 'Clinic',
      when: '8 Feb 2026',
      where: 'Hillview Community Club',
      slug: 'bukit-gombak-clinic-2026',
      description: 'Following the strong response to our first edition, we returned to Bukit Gombak for a second year with our multi-sport clinic for young participants. Kids rotated through dedicated badminton and table tennis stations, followed by agility exercises designed to support both sports. The programme gave participants a fun and engaging way to experience both sports, learn their fundamentals and discover new interests through structured coaching and play.',
      services: [
        'Multi-Sport Clinic Programme Planning & Execution',
        'Professional Badminton & Table Tennis Coaches',
        'Kids Sports Programme Design',
        'Participant & On-Site Management'
      ],
      partners: [
        { name: 'People\u2019s Association', logo: 'assets/img/partners/peoples-association.png' },
        { name: 'Bukit Gombak', logo: 'assets/img/partners/bukit-gombak.png' },
        { name: 'Community Sports Network @ Bukit Gombak', logo: 'assets/img/partners/bukit-gombak-csn.png' }
      ],
      photos: [
        'bukit-gombak-clinic-2026-1.jpg',
        'bukit-gombak-clinic-2026-2.jpg',
        'bukit-gombak-clinic-2026-3.jpg',
        'bukit-gombak-clinic-2026-4.jpg',
        'bukit-gombak-clinic-2026-5.jpg',
        'bukit-gombak-clinic-2026-6.jpg',
        'bukit-gombak-clinic-2026-7.jpg',
        'bukit-gombak-clinic-2026-8.jpg',
        'bukit-gombak-clinic-2026-9.jpg',
        'bukit-gombak-clinic-2026-10.jpg'
      ]
    },
    {
      title: 'ÉB @ Northbrooks Secondary School',
      type: 'Clinic',
      when: '23 Oct 2025',
      where: 'Northbrooks Secondary School',
      slug: 'northbrooks-school-2025',
      description: 'We partnered with Northbrooks Secondary School to deliver an engaging badminton experience combining inspiration with on-court action. Our Co-Founder and Technical Director, Loh Kean Hean, shared his journey and experiences as a professional badminton player, followed by group training drills where students put their skills into practice. The session concluded with exhibition matches alongside the students, giving them the opportunity to interact, learn and experience badminton up close with a professional athlete.',
      services: [
        'Athlete Sharing & Student Engagement',
        'Badminton Training & Group Drills'
      ],
      partners: [
        { name: 'Northbrooks Secondary School', logo: 'assets/img/partners/northbrooks-secondary-school.png' }
      ],
      photos: [
        'northbrooks-school-2025-1.jpg',
        'northbrooks-school-2025-2.jpg',
        'northbrooks-school-2025-3.jpg',
        'northbrooks-school-2025-4.jpg',
        'northbrooks-school-2025-5.jpg',
        'northbrooks-school-2025-6.jpg',
        'northbrooks-school-2025-7.jpg',
        'northbrooks-school-2025-8.jpg',
        'northbrooks-school-2025-9.jpg'
      ]
    },
    {
      title: 'ÉB @ KFF Singapore Badminton Open 2025',
      type: 'Carnival',
      when: '30 May – 1 Jun 2025',
      where: 'OCBC Square',
      slug: 'kff-singapore-open-2025',
      description: 'At the KFF Singapore Badminton Open 2025, we took our passion beyond the academy to create a carnival experience that brought the community closer to badminton. From complimentary clinics and masterclass to signed giveaways from Loh Kean Yew and Yeo Jia Min, as well as an autograph session with Alex Lanier, we brought together our expertise and connections to create memorable experiences that reflect our community-first mission of sharing the joy of badminton.',
      services: [
        'Event Conceptualisation, Planning & Execution',
        'National Athlete Engagement',
        'Professional Badminton Coaches & On-Court Facilitation',
        'Games, Giveaways & Participant Engagement',
        'Autograph Session Management',
        'On-Site Event Operations'
      ],
      partners: [
        { name: 'Singapore Badminton Association', logo: 'assets/img/partners/sba.png' }
      ],
      photos: [
        'kff-singapore-open-2025-1.jpg',
        'kff-singapore-open-2025-2.jpg',
        'kff-singapore-open-2025-3.jpg',
        'kff-singapore-open-2025-4.jpg',
        'kff-singapore-open-2025-5.jpg',
        'kff-singapore-open-2025-6.jpg',
        'kff-singapore-open-2025-7.jpg',
        'kff-singapore-open-2025-8.jpg',
        'kff-singapore-open-2025-9.jpg',
        'kff-singapore-open-2025-10.jpg',
        'kff-singapore-open-2025-11.jpg',
        'kff-singapore-open-2025-12.jpg',
        'kff-singapore-open-2025-13.jpg',
        'kff-singapore-open-2025-14.jpg'
      ]
    },
    {
      title: 'Joo Chiat Badminton Clinic 2025',
      type: 'Clinic',
      when: '11 May 2025',
      where: 'Joo Chiat Community Club',
      slug: 'joo-chiat-clinic-2025',
      photos: [
        'joo-chiat-clinic-2025-1.jpg',
        'joo-chiat-clinic-2025-2.jpg',
        'joo-chiat-clinic-2025-3.jpg',
        'joo-chiat-clinic-2025-4.jpg',
        'joo-chiat-clinic-2025-5.jpg',
        'joo-chiat-clinic-2025-6.jpg',
        'joo-chiat-clinic-2025-7.jpg',
        'joo-chiat-clinic-2025-8.jpg',
        'joo-chiat-clinic-2025-9.jpg',
        'joo-chiat-clinic-2025-10.jpg',
        'joo-chiat-clinic-2025-11.jpg',
        'joo-chiat-clinic-2025-12.jpg'
      ]
    },
    {
      title: 'Siglap South Badminton Clinic 2025',
      type: 'Clinic',
      when: '10 May 2025',
      where: 'Siglap South Community Centre',
      slug: 'siglap-south-clinic-2025',
      photos: [
        'siglap-south-clinic-2025-1.jpg',
        'siglap-south-clinic-2025-2.jpg',
        'siglap-south-clinic-2025-3.jpg',
        'siglap-south-clinic-2025-4.jpg',
        'siglap-south-clinic-2025-5.jpg',
        'siglap-south-clinic-2025-6.jpg',
        'siglap-south-clinic-2025-7.jpg',
        'siglap-south-clinic-2025-8.jpg'
      ]
    },
    {
      title: 'Bukit Gombak Sports Clinic 2025',
      type: 'Clinic',
      when: '26 Jan 2025',
      where: 'Hillview Community Club',
      slug: 'bukit-gombak-clinic-2025',
      description: 'We designed and delivered a multi-sport clinic for young participants to experience both badminton and table tennis in one programme. Kids rotated across sport-specific coaching stations and agility exercises, gaining first-hand exposure to the fundamentals of both sports. The experience concluded with a sharing by current and former national players, giving participants the opportunity to learn on court while drawing inspiration from those who have competed at the highest level.',
      services: [
        'Multi-Sport Clinic Programme Planning & Execution',
        'Professional Badminton & Table Tennis Coaches',
        'Athlete Sharing & Engagement',
        'Participant & On-Site Management'
      ],
      partners: [
        { name: 'People\u2019s Association', logo: 'assets/img/partners/peoples-association.png' },
        { name: 'Bukit Gombak', logo: 'assets/img/partners/bukit-gombak.png' },
        { name: 'Community Sports Network @ Bukit Gombak', logo: 'assets/img/partners/bukit-gombak-csn.png' }
      ],
      photos: [
        'bukit-gombak-clinic-2025-1.jpg',
        'bukit-gombak-clinic-2025-2.jpg',
        'bukit-gombak-clinic-2025-3.jpg',
        'bukit-gombak-clinic-2025-4.jpg',
        'bukit-gombak-clinic-2025-5.jpg',
        'bukit-gombak-clinic-2025-6.jpg',
        'bukit-gombak-clinic-2025-7.jpg',
        'bukit-gombak-clinic-2025-8.jpg',
        'bukit-gombak-clinic-2025-9.jpg',
        'bukit-gombak-clinic-2025-10.jpg',
        'bukit-gombak-clinic-2025-11.jpg',
        'bukit-gombak-clinic-2025-12.jpg'
      ]
    },
    {
      title: 'Kolam Ayer Badminton Clinic 2024',
      type: 'Clinic',
      when: '23 Nov 2024',
      where: 'Kolam Ayer Community Club',
      slug: 'kolam-ayer-clinic-2024',
      photos: [
        'kolam-ayer-clinic-2024-1.jpg',
        'kolam-ayer-clinic-2024-2.jpg',
        'kolam-ayer-clinic-2024-3.jpg',
        'kolam-ayer-clinic-2024-4.jpg',
        'kolam-ayer-clinic-2024-5.jpg',
        'kolam-ayer-clinic-2024-6.jpg',
        'kolam-ayer-clinic-2024-7.jpg',
        'kolam-ayer-clinic-2024-8.jpg',
        'kolam-ayer-clinic-2024-9.jpg',
        'kolam-ayer-clinic-2024-10.jpg'
      ]
    },
    {
      title: 'Paya Lebar Badminton Clinic 2024',
      type: 'Clinic',
      when: '18 May 2024',
      where: 'Paya Lebar Kovan Community Club',
      slug: 'paya-lebar-kovan-clinic-2024',
      photos: [
        'paya-lebar-kovan-clinic-2024-1.jpg',
        'paya-lebar-kovan-clinic-2024-2.jpg',
        'paya-lebar-kovan-clinic-2024-3.jpg',
        'paya-lebar-kovan-clinic-2024-4.jpg',
        'paya-lebar-kovan-clinic-2024-5.jpg',
        'paya-lebar-kovan-clinic-2024-6.jpg',
        'paya-lebar-kovan-clinic-2024-7.jpg',
        'paya-lebar-kovan-clinic-2024-8.jpg'
      ]
    }
  ];

  var EVENT_GROUP_LABEL = { carnival: 'Carnivals', clinic: 'Clinics', competition: 'Competitions' };

  /* Partner logos: drop the supplied file in assets/img/Photos/Partners/,
     run `bash tools/build-partner-logos.sh` and point `logo` at the export.
     Entries with no logo render as a name chip rather than a fake mark, so
     the ones we have a mark for are listed first. */
  var PARTNERS = [
    { key: 'asics', name: 'ASICS', logo: 'assets/img/partners/asics.png' },
    { key: 'pa', name: 'People\u2019s Association', logo: 'assets/img/partners/peoples-association.png' },
    { key: 'sba', name: 'Singapore Badminton Association', logo: 'assets/img/partners/sba.png' },
    { key: 'singhealth', name: 'SingHealth Community Hospitals', logo: 'assets/img/partners/singhealth-community-hospitals.png' }
  ];

  /* Curated third-party coverage for the Singapore Shuttlers Hub. Dates and
     topics are stored explicitly so the hub can filter and sort the links
     without inferring facts from the headline. */
  var EXTERNAL_NEWS = [
    {
      title: 'Loh Kean Yew crashes out of BWF World Championships after another loss to Victor Lai',
      publisher: 'Red Hot Singapore', date: '2026-08-20',
      url: 'https://www.redhot.sg/loh-kean-yew-crashes-out-of-bwf-world-championships-after-another-loss-to-victor-lai-708088.html',
      topic: 'Loh Kean Yew'
    },
    {
      title: "Loh Kean Yew misses opportunity to win S'pore Badminton Open men's singles final",
      publisher: 'Mothership', date: '2026-05-31',
      url: 'https://mothership.sg/2026/05/loh-kean-yew-singapore-badminton-open/',
      topic: 'Loh Kean Yew'
    },
    {
      title: 'Loh Kean Yew mara ke separuh akhir Kejohanan Badminton Terbuka SG',
      publisher: 'BERITA Mediacorp', date: '2026-05-29',
      url: 'https://berita.mediacorp.sg/sukan/loh-kean-yew-mara-ke-separuh-akhir-kejohanan-badminton-terbuka-sg-1034706',
      topic: 'Loh Kean Yew · Yeo Jia Min · Jason Teh'
    },
    {
      title: 'Tur BWF 2026: Gloria Emanuelle Widjaja Punya Tandem Baru dari Singapura',
      publisher: 'detikSport', date: '2026-01-13',
      url: 'https://sport.detik.com/raket/d-8304923/tur-bwf-2026-gloria-emanuelle-widjaja-punya-tandem-baru-dari-singapura',
      topic: 'Terry Hee'
    }
  ];

  /* ---------------------------------------------------------------
     ARTICLES — News page + one generated page each (news/<slug>.html)
     `body` is an ordered list of blocks: p | h2 | quote.
     Regenerate the article pages after editing:  node tools/build-news.js
     --------------------------------------------------------------- */
  var ARTICLES = [
    {
      slug: 'bronze-builds-belief-for-para-badminton-athlete-lim',
      title: 'Bronze Builds Belief for Para Badminton Athlete Lim',
      category: 'Features', date: '2026-01-30',
      tags: ['Features'],
      author: { name: 'Jeremiah Ong', image: 'assets/img/authors/jeremiah-ong.jpg', href: '#author-jeremiah-ong' },
      excerpt: 'National para badminton player Xavier Lim left the 2025 ASEAN Para Games in Nakhon Ratchasima with an abundant haul – a joint bronze in the men’s singles SH6 – and, more…',
      body: [
        { type: 'p', text: 'National para badminton player Xavier Lim left the 2025 ASEAN Para Games in Nakhon Ratchasima with an abundant haul – a joint bronze in the men’s singles SH6 – and, more importantly, sharper footwork, greater mental strength and belief as he looks to kickstart his season.' },
        { type: 'quote', text: '“The areas I’ve improved the most on are my footwork and my mental strength. Footwork is such an important part of the game, especially so for us short-stature players; we need to be able to cover the whole court with shorter reach. I’ve been working with my coaches a lot on maximising my speed and efficiency of my footwork, to cover the court well.”' },
        { type: 'p', text: 'Adding that his second appearance at the regional Games came with fewer “jitters” compared to his debut in Cambodia in 2023, Lim credited his coaches and sports psychologist for helping him manage pre-game nerves and “maintain focus regardless of the scoreline”. The improved mental approach, he said, allowed him to perform closer to his level during training.' },
        { type: 'p', text: 'After an opening 2-0 (21-18, 21-13) pool stage win against Asian Youth Para Games silver medallist John Cyrus Maclang of the Philippines, Lim faced second seed and eventual gold medallist Subhan Subhan in his next pool stage match.' },
        { type: 'p', text: 'He fell in straight sets (21-9, 21-10) to the Indonesian but still secured a semi-final berth where he was due to face home hope and world no.4 Natthapong Meechai.' },
        { type: 'p', text: 'A 2-0 (21-7, 21-11) loss marked the end of his campaign, but not before bagging the joint bronze on his second outing at the Games' },
        { type: 'p', text: 'Cutting his teeth against superior opponents has only fuelled his hunger in pursuit of improvement.' },
        { type: 'quote', text: '“If you want to be the best, you have to face the best, and it was certainly a good experience playing the top players in ASEAN in Subhan and Nattapong. It’s always great to see how my game measures up against the top players and where I can improve or learn from them,”' },
        { type: 'p', text: 'So, returning home with a medal was merely a bonus for the full-time pharmacist.' },
        { type: 'p', text: '“It definitely feels great to medal, and it’s one of the goals in my badminton career. However, I wasn’t too fixated on the result or getting on the podium, but rather the process and gameplay,” he said.' },
        { type: 'p', text: 'Some other improvements Lim noticed in his performances as compared to his last APG outing were “in my movement on court and tactical understanding”.' },
        { type: 'p', text: 'The major Games experience of interacting with fellow Team Singapore athletes and athletes from other countries was also a highlight of Lim’s time in Thailand.' },
        { type: 'p', text: '“It was enjoyable to watch everyone push their limits,” he added. He was among the 37-strong Team Singapore contingent who often found themselves hopping between sporting venues to cheer each other on.' },
        { type: 'p', text: 'Top-tier competition will come thick and fast for the 25-year-old at the Feb 8–14 Badminton World Federation (BWF) Para Badminton World Championships in Manama, Bahrain, where he is slated to compete in the men’s singles and doubles, where he will partner Brunei’s Ak Muhd Amirul Faiq Pg Zali.' },
        { type: 'p', text: 'A short break will follow before a push towards qualification for October’s Asian Para Games in Nagoya.' },
        { type: 'quote', text: '“I will definitely be taking the lessons learnt and integrating them into my plans for the Asian Games and subsequently the 2028 Paralympics.' },
        { type: 'quote', text: '“I maintain the same passion and determination in working towards qualification for the Games.”' },
        { type: 'p', text: 'With a busy season ahead, Lim’s podium start provides timely encouragement, but it is his renewed belief that will be crucial in carrying him through the months to come.' },
        { type: 'quote', text: '“Belief is the biggest lesson I am taking away.”' },
        { type: 'quote', text: '“To always believe in myself, even when the odds are stacked against me. I need to always trust in my own abilities and dig deep to fight it out.”' }
      ]
    },
    {
      slug: 'an-completes-malaysia-open-three-peat',
      title: 'An completes Malaysia Open three-peat as Kunlavut claims maiden Super 1000 title',
      category: 'BWF World Tour', date: '2026-01-13',
      tags: ['BWF World Tour'],
      author: { name: 'Jeremiah Ong', image: 'assets/img/authors/jeremiah-ong.jpg', href: '#author-jeremiah-ong' },
      excerpt: 'It was the same old story in the women’s singles at the season-opening Malaysia Open, as world no. 1 An completed a three-peat after dispatching China’s Wang Zhiyi 21-15,…',
      body: [
        { type: 'h2', text: 'An-touchable' },
        { type: 'p', text: 'It was the same old story in the women’s singles at the season-opening Malaysia Open, as world no. 1 An completed a three-peat after dispatching China’s Wang Zhiyi 21-15, 24-22 — with December’s Badminton World Federation (BWF) Tour Finals 2-1 defeat likely still fresh in the Chinese player’s memory.' },
        { type: 'p', text: 'Wang pushed hard in the second game and looked poised to take it to a decider after racing to a commanding 17-9 lead. But An had other ideas as she stormed back from 9-17 down to win 24-22 and seal her ninth consecutive victory over Wang Zhiyi and her fifth straight individual title.' },
        { type: 'p', text: 'Elsewhere in the draw, former world champion PV Sindhu also made a remarkable semi-final charge on her competitive comeback after a lengthy injury break. In the earlier rounds, she beat world no. 33 Chinese Taipei’s Sung Shuo-yun and dismissed eighth seed Japan’s Tomoka Miyazaki in just 33 minutes.' },
        { type: 'p', text: 'A quarter-final walkover against Japan’s Akane Yamaguchi — who was wearing a knee brace and retired after losing the first game 21-11 — sent her into the last four, where she later fell to Wang 21-16, 21-15. Her performance in Kuala Lumpur signals momentum building once again, with a projected rise to world no.12.' },
        { type: 'h2', text: 'Kunlavut claims his Super 1000 moment' },
        { type: 'p', text: 'Former world champion Kunlavut Vitidsarn stood on the brink of his maiden Super 1000 title against reigning world champion Shi Yuqi, a familiar rival who had beaten him at the BWF Tour Finals semi-finals just weeks earlier.' },
        { type: 'p', text: 'And Kunlavut had his fairytale ending when the reigning world champion Shi Yuqi retired with a back injury in the final, crushing the latter’s hopes of a third straight Malaysian Open title. The Thai edged the opening game 23-21, before Shi pulled out of the showpiece to hand Kunlavut his maiden Super 1000 title, just a day after reaching his first final at this level.' },
        { type: 'p', text: '“I felt a lot of pressure in the match, but it was also very exciting. This is my first time at a big Super 1000 tournament, and I really hoped to win the gold. It is just amazing, I’m so happy,” Kunlavut told The Star Malaysia.' },
        { type: 'p', text: 'He also expressed his gratitude to Malaysian badminton icon Lee Chong Wei for the guidance he received.' },
        { type: 'p', text: '“He shared everything I needed to know, both on and off the court, and I am very grateful to him," he added.' },
        { type: 'h2', text: 'Early exits and home heartbreak' },
        { type: 'p', text: 'Olympic bronze medallist Lee Zii Jia returned to competition after four months of rehabilitation but struggled to find rhythm, exiting in the opening round after a 39-minute defeat to India’s Ayush Shetty.' },
        { type: 'p', text: 'Singapore’s Loh Kean Yew suffered a similar fate, bowing out at the first hurdle to eventual semi-finalist and third seed Anders Antonsen 21-13, 14-21, 21-18. Compatriot Jason Teh also exited early, losing to India’s Lakshya Sen 21-16, 15-21, 21-14.' },
        { type: 'p', text: 'Home hopes in the women’s doubles, Pearly Tan and Thinaah Muralitharan, finally broke the duck of three consecutive early exits at their home Open, but fell in the second round after losing to Indonesia’s Febriana Kusuma and Meilysa Puspitasari.' },
        { type: 'p', text: 'The world no. 2 pair and SEA Games gold medallists beat the Indonesians in the SEA Games final last month, but succumbed to a tight 24-26, 17-21 defeat on this occasion.' },
        { type: 'p', text: 'Instead, it was China that reigned supreme in the women’s doubles with top-ranked pair Liu Shengshu and Tan Ning avenging their World Tour Finals semi-final loss, seeing out South Korea’s Baek Ha-na and Lee So-hee 21-18. 21-12. China were also guaranteed another winner with an all-China final in the mixed doubles, with second seed Jiang Zhenbang and Wei Yaxin taking on top seed Feng Yan Zhe and Huang Dong Ping, with the latter triumphant in a closely-fought 21-19, 21-19 victory.' },
        { type: 'p', text: 'Malaysian pair and reigning world champions Chen Tang Jie and Toh Ee Wei also missed out on their target of a final berth as their charge was halted in the quarter-finals after a 21-17, 17-21, 21-10 loss to Hong Kong’s Tang Chun Man and Tse Ying Suet.' },
        { type: 'h2', text: 'Men’s doubles — so close yet so far' },
        { type: 'p', text: 'The hosts’ best chance of silverware ultimately came in the men’s doubles – and it came with the nation watching.' },
        { type: 'p', text: 'World No. 2 pair Aaron Chia and Soh Wooi Yik took on South Korean world No. 1 duo Kim Won Ho and Seo Seung Jae in the final, with Malaysian Prime Minister Anwar Ibrahim watching from the stands.' },
        { type: 'p', text: 'After trading sets, the Malaysians mounted a spirited comeback from 11-4 down in the decider, roaring back to 18-17 behind a thunderous home crowd. But composure prevailed on the South Koreans\' side, as they closed out a 21-15, 12-21, 21-18 victory to seal the title. Malaysia’s 12-year men’s doubles title drought at the tournament continues (since Goh V Shem and Lim Khim Wah’s triumph in 2014).' },
        { type: 'p', text: 'The curtain falls on the Malaysia Open with An reigning supreme in the women’s singles and Kunlavut cementing his place in badminton’s elite – the Thai is only the ninth men’s singles player to win titles at a minimum of four BWF World Tour tiers.' },
        { type: 'p', text: 'For more badminton-related news, follow Élever Badminton on Instagram and Facebook.' }
      ]
    }
  ];

  /* ---------------------------------------------------------------
     RALLYONE — the rating and community platform we point players at
     --------------------------------------------------------------- */
  var RALLY_ONE = {
    home: 'https://www.rallyone.sg',
    features: [
      { key: 'rankings', icon: '📊', name: 'Rankings',
        desc: 'See where you actually stand among badminton players in Singapore.',
        href: 'https://www.rallyone.sg/badminton/rankings' },
      { key: 'community', icon: '👥', name: 'Community & social games',
        desc: 'Find a recreational group or social game near you. The best place to find people to play with regularly.',
        href: 'https://www.rallyone.sg/badminton/community', primary: true },
      { key: 'tournaments', icon: '🏆', name: 'Tournaments',
        desc: 'Browse open badminton tournaments in Singapore and enter.',
        href: 'https://www.rallyone.sg/badminton/tournaments' }
    ]
  };


  /* ---------------------------------------------------------------
     TEAM SINGAPORE — SG Hub "Team Singapore" tab
     ---------------------------------------------------------------
     `rank` is a LAST-KNOWN figure with the date it was true (`rankAs`),
     never presented as live. The panel links to the official BWF ranking
     page for the current number, and the news feed pulls current stories
     per player at page load.
     Update `rank`/`rankAs` when you refresh these by hand; the site never
     claims a stale number is today's.
     --------------------------------------------------------------- */
  var TEAM_SG = {
    rankingUrl: 'https://bwf.tournamentsoftware.com/ranking/ranking.aspx?rid=70',
    calendarUrl: 'https://corporate.bwfbadminton.com/events/calendar/2026/all/0/-1',
    sbaUrl: 'https://singaporebadminton.org.sg/',
    players: [
      {
        name: 'Loh Kean Yew', discipline: 'Men’s singles', code: 'MS',
        rank: 14, rankAs: 'May 2026',
        note: 'World champion in 2021 — the first Singaporean to win a BWF world title.',
        highlights: ['2021 World Champion', 'Olympian (Tokyo 2020, Paris 2024)'],
        news: 'Loh Kean Yew badminton',
        bwf: 'https://bwfbadminton.com/player/76115/loh-kean-yew'
      },
      {
        name: 'Yeo Jia Min', discipline: 'Women’s singles', code: 'WS',
        rank: 38, rankAs: 'May 2026',
        note: 'Former World Junior No. 1 and Singapore’s lead women’s singles player.',
        highlights: ['Former World Junior No. 1', 'Paris 2024 round of 16'],
        news: 'Yeo Jia Min badminton',
        bwf: 'https://bwfbadminton.com/?s=Yeo+Jia+Min'
      },
      {
        name: 'Jason Teh', discipline: 'Men’s singles', code: 'MS',
        note: 'Singapore’s second men’s singles representative on the world tour.',
        highlights: ['SEA Games team medallist', '2022 Commonwealth Games team bronze'],
        news: 'Jason Teh badminton Singapore',
        bwf: 'https://bwfbadminton.com/?s=Jason+Teh'
      },
      {
        name: 'Terry Hee', discipline: 'Doubles', code: 'MD',
        note: 'Commonwealth Games mixed doubles champion, now competing in men’s doubles.',
        highlights: ['2022 Commonwealth Games gold (XD)', '2022 India Open champion'],
        news: 'Terry Hee badminton',
        bwf: 'https://bwfbadminton.com/?s=Terry+Hee'
      }
    ],
    /* Where the national team's next competitions come from. The hub reads
       the same 2026 calendar the season tracker uses, so this list can never
       drift out of step with it. */
    watchFor: ['Singapore Open', 'BWF World Tour Finals', 'World Championships']
  };

  /* ---------------------------------------------------------------
     RECREATIONAL PLAY GROUPS — SG Hub -> Local -> Play -> Social groups
     ---------------------------------------------------------------
     A public list of regular social sessions so a new player can find one
     and turn up (client, Sep 2026). Each entry needs all five fields
     below — a group with no day, time or contact is not something a
     reader can act on, so partial entries are better left out than
     guessed at:

       name     Group or club name
       region   Central | West | North | North-East | East
       day      'Every Tuesday' / 'Saturdays & Sundays'
       time     '20:00 - 22:00'
       venue    Where they play
       level    Who it suits, in the group's own words
       contact  { label, href } — WhatsApp, Telegram, email or a club page
       rallyone Optional RallyOne community page

     THIS LIST IS DELIBERATELY EMPTY until Élever supplies verified
     details. Nothing here is invented: an unverified time or phone number
     sends a player to the wrong court. Until it is filled the panel shows
     RallyOne's live community directory and an invitation to be listed.
     --------------------------------------------------------------- */
  var PLAY_GROUPS = [];

  /* ---------------------------------------------------------------
     SHOPS — SG Hub -> Local -> Shop
     ---------------------------------------------------------------
     Where to buy rackets, shoes, shuttles and stringing. `kind` files the
     entry under the "In person" or the "Online & official dealer
     directories" heading. Ranges, services and opening hours change
     constantly, so every entry links to the shop's OWN page and the
     section says so rather than restating stock we cannot keep current.
     --------------------------------------------------------------- */
  var SHOPS = [
    {
      kind: 'physical', area: 'East', name: 'Decathlon Bedok',
      address: 'ESR BizPark @ Chai Chee', categories: ['shoes', 'stringing', 'rackets', 'apparel'],
      desc: 'Large multi-sport store at ESR BizPark @ Chai Chee, with badminton gear and restringing services listed.',
      href: 'https://www.decathlon.sg/s/sports-stores/bedok', linkLabel: 'Official store page'
    },
    {
      kind: 'physical', area: 'Central', name: 'Decathlon Orchard',
      address: 'The Centrepoint, Orchard Road', categories: ['shoes', 'rackets', 'apparel'],
      desc: 'Central option at The Centrepoint for trying entry-to-intermediate equipment in person.',
      href: 'https://www.decathlon.sg/s/sports-stores/orchard', linkLabel: 'Official store page'
    },
    {
      kind: 'physical', area: 'Queensway', name: 'Gala Sports',
      address: '#01-33, Queensway Shopping Centre', categories: ['rackets'],
      desc: 'A badminton specialist at #01-33 Queensway Shopping Centre, listed in VICTOR Singapore’s authorised-dealer directory.',
      href: 'https://www.google.com/maps/search/?api=1&query=Gala%20Sports%201%20Queensway%20Singapore%20149053',
      linkLabel: 'Open in Google Maps'
    },
    {
      kind: 'online', area: 'Online', name: 'Decathlon Singapore',
      categories: ['shoes', 'rackets', 'apparel'],
      desc: 'Rackets, shoes, shuttles and bags online with click-and-collect at any of its Singapore stores.',
      href: 'https://www.decathlon.sg/c/badminton', linkLabel: 'Shop online'
    },
    {
      kind: 'online', area: 'Directory', name: 'VICTOR authorised dealers',
      categories: ['shoes', 'rackets', 'apparel'],
      desc: 'VICTOR Singapore’s own list of authorised stockists — the reliable way to check a shop sells genuine stock.',
      href: 'https://www.victorsport.com/stores', linkLabel: 'Find a dealer'
    },
    {
      kind: 'online', area: 'Directory', name: 'YONEX store locator',
      categories: ['shoes', 'stringing', 'rackets', 'apparel'],
      desc: 'YONEX’s official directory of retailers and stringing partners, filterable by country.',
      href: 'https://www.yonex.com/badminton/dealers/', linkLabel: 'Find a retailer'
    }
  ];

  window.ELEVER_DATA = {
    coaches: COACHES,
    pathways: PATHWAYS,
    classes: CLASSES,
    camps: CAMPS,
    campPhotoBase: CAMP_PHOTO_BASE,
    campThumbBase: CAMP_THUMB_BASE,
    eventTypes: EVENT_TYPES,
    eventServices: EVENT_SERVICES,
    eventsUpcoming: EVENTS_UPCOMING,
    eventsPast: EVENTS_PAST,
    eventShowcase: EVENT_SHOWCASE,
    eventPhotoBase: EVENT_PHOTO_BASE,
    eventThumbBase: EVENT_THUMB_BASE,
    eventGroupLabel: EVENT_GROUP_LABEL,
    partners: PARTNERS,
    articles: ARTICLES,
    externalNews: EXTERNAL_NEWS,
    rallyOne: RALLY_ONE,
    playGroups: PLAY_GROUPS,
    shops: SHOPS,
    teamSg: TEAM_SG
  };
})();
