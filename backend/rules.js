// Forward Chaining Rule Engine untuk Comic Recommendation
class ComicRuleEngine {
  constructor() {
    this.rules = this._initializeRules();
    this.facts = {};
    this.recommendations = [];
  }

  _initializeRules() {
    return [
      // Rules berdasarkan genre
      {
        name: 'action_lover',
        conditions: (facts) => facts.genres?.includes('Action'),
        action: (comics) => comics.filter(c => c.genre.includes('Action')),
        weight: 2.0
      },
      {
        name: 'fantasy_enthusiast',
        conditions: (facts) => facts.genres?.includes('Fantasy'),
        action: (comics) => comics.filter(c => c.genre.includes('Fantasy')),
        weight: 1.8
      },
      {
        name: 'drama_seeker',
        conditions: (facts) => facts.genres?.includes('Drama'),
        action: (comics) => comics.filter(c => c.genre.includes('Drama')),
        weight: 1.5
      },
      {
        name: 'comedy_lover',
        conditions: (facts) => facts.genres?.includes('Comedy'),
        action: (comics) => comics.filter(c => c.genre.includes('Comedy')),
        weight: 1.3
      },

      // Rules berdasarkan tipe komik
      {
        name: 'manga_preference',
        conditions: (facts) => facts.types?.includes('Manga'),
        action: (comics) => comics.filter(c => c.tipe === 'Manga'),
        weight: 1.5
      },
      {
        name: 'manhwa_preference',
        conditions: (facts) => facts.types?.includes('Manhwa'),
        action: (comics) => comics.filter(c => c.tipe === 'Manhwa'),
        weight: 1.5
      },
      {
        name: 'manhua_preference',
        conditions: (facts) => facts.types?.includes('Manhua'),
        action: (comics) => comics.filter(c => c.tipe === 'Manhua'),
        weight: 1.5
      },

      // Rules berdasarkan status
      {
        name: 'ongoing_preference',
        conditions: (facts) => facts.statuses?.includes('Ongoing'),
        action: (comics) => comics.filter(c => c.status === 'Ongoing'),
        weight: 1.2
      },
      {
        name: 'completed_preference',
        conditions: (facts) => facts.statuses?.includes('Completed'),
        action: (comics) => comics.filter(c => c.status === 'Completed'),
        weight: 1.2
      },

      // Rules berdasarkan rating
      {
        name: 'high_rating',
        conditions: (facts) => (facts.min_rating || 0) >= 8.5,
        action: (comics) => comics.filter(c => c.rating >= 8.5),
        weight: 2.0
      },
      {
        name: 'good_rating',
        conditions: (facts) => 8.0 <= (facts.min_rating || 0) && (facts.min_rating || 0) < 8.5,
        action: (comics) => comics.filter(c => c.rating >= 8.0),
        weight: 1.5
      },
      {
        name: 'decent_rating',
        conditions: (facts) => 7.5 <= (facts.min_rating || 0) && (facts.min_rating || 0) < 8.0,
        action: (comics) => comics.filter(c => c.rating >= 7.5),
        weight: 1.2
      },

      // Rule berdasarkan tahun rilis - filter berdasarkan minimum year yang user input
      {
        name: 'min_year_filter',
        conditions: (facts) => (facts.min_year || 0) > 0,
        action: (comics, facts) => comics.filter(c => {
          const year = new Date(c.release_date).getFullYear();
          return year >= (facts.min_year || 0);
        }),
        weight: 1.2
      },

      // Rules khusus untuk kombinasi
      {
        name: 'action_fantasy_combo',
        conditions: (facts) => facts.genres?.includes('Action') && facts.genres?.includes('Fantasy'),
        action: (comics) => comics.filter(c => c.genre.includes('Action') && c.genre.includes('Fantasy')),
        weight: 2.5
      },
      {
        name: 'completed_high_rating',
        conditions: (facts) => facts.statuses?.includes('Completed') && (facts.min_rating || 0) >= 8.0,
        action: (comics) => comics.filter(c => c.status === 'Completed' && c.rating >= 8.0),
        weight: 2.2
      }
    ];
  }

  forwardChain(userPreferences, allComics) {
    this.facts = userPreferences;
    this.recommendations = [];

    let workingMemory = JSON.parse(JSON.stringify(allComics));
    const appliedRules = [];

    console.log('=== FORWARD CHAINING PROCESS ===');
    console.log('Initial facts:', this.facts);
    console.log('Initial comics:', workingMemory.length);

    let iteration = 0;
    const maxIterations = 10;

    while (iteration < maxIterations) {
      iteration++;
      console.log(`\n--- Iteration ${iteration} ---`);
      console.log(`Comics in working memory: ${workingMemory.length}`);

      let rulesFired = false;

      for (const rule of this.rules) {
        // Skip jika rule sudah diaplikasikan
        if (appliedRules.includes(rule.name)) continue;

        // Cek kondisi rule
        if (rule.conditions(this.facts)) {
          console.log(`Firing rule: ${rule.name}`);

          // Eksekusi action rule - pass facts untuk rules yang perlu akses
          const filteredComics = rule.action(workingMemory, this.facts);

          if (filteredComics.length > 0) {
            // Tambahkan ke recommendations dengan weight
            for (const comic of filteredComics) {
              comic.score = (comic.score || 0) + rule.weight;
              comic.matched_rules = comic.matched_rules || [];
              comic.matched_rules.push(rule.name);
            }

            workingMemory = filteredComics;
            appliedRules.push(rule.name);
            rulesFired = true;
            console.log(`Rule '${rule.name}' applied. Remaining comics: ${workingMemory.length}`);
          }
        }
      }

      // Berhenti jika tidak ada rule yang bisa diaplikasikan
      if (!rulesFired) {
        console.log('No more rules to fire. Stopping.');
        break;
      }
    }

    // Final recommendations
    this.recommendations = workingMemory;

    // Sort berdasarkan score
    this.recommendations.sort((a, b) => (b.score || 0) - (a.score || 0));

    console.log('\n=== FINAL RESULTS ===');
    console.log(`Total recommendations: ${this.recommendations.length}`);
    this.recommendations.slice(0, 5).forEach((comic, i) => {
      console.log(`${i + 1}. ${comic.title} - Score: ${(comic.score || 0).toFixed(2)}`);
    });

    return this.recommendations;
  }

  explainRecommendation(comic) {
    let explanation = `**${comic.title}** direkomendasikan karena:\n`;

    (comic.matched_rules || []).forEach((ruleName) => {
      explanation += `✓ ${this._getRuleExplanation(ruleName)}\n`;
    });

    explanation += `\n**Total Score**: ${(comic.score || 0).toFixed(2)}`;
    return explanation;
  }

  _getRuleExplanation(ruleName) {
    const explanations = {
      action_lover: 'Anda menyukai genre Action',
      fantasy_enthusiast: 'Anda menyukai genre Fantasy',
      drama_seeker: 'Anda menyukai genre Drama',
      comedy_lover: 'Anda menyukai genre Comedy',
      manga_preference: 'Anda memilih tipe Manga',
      manhwa_preference: 'Anda memilih tipe Manhwa',
      manhua_preference: 'Anda memilih tipe Manhua',
      ongoing_preference: 'Anda memilih status Ongoing',
      completed_preference: 'Anda memilih status Completed',
      high_rating: 'Rating komik ini ≥ 8.5',
      good_rating: 'Rating komik ini ≥ 8.0',
      decent_rating: 'Rating komik ini ≥ 7.5',
      min_year_filter: 'Komik rilis sesuai tahun minimum yang dipilih',
      action_fantasy_combo: 'Kombinasi Action dan Fantasy',
      completed_high_rating: 'Komik completed dengan rating tinggi'
    };
    return explanations[ruleName] || 'Rule terpenuhi';
  }
}

module.exports = ComicRuleEngine;
