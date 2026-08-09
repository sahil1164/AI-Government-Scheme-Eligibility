import schemes from "../dataset/schemes.json" with { type: "json" };

const checkEligibility = (req, res) => {

  const user = req.body;

  const eligible = [];
  const partial = [];
  const notEligible = [];

  let totalScore = 0;

  schemes.forEach((scheme) => {

    let score = 0;
    let checks = 0;

    // AGE MIN
    if (scheme.min_age !== undefined) {
      checks++;
      if (user.age >= scheme.min_age) score++;
    }

    // AGE MAX
    if (scheme.max_age !== undefined) {
      checks++;
      if (user.age <= scheme.max_age) score++;
    }

    // INCOME
    if (scheme.max_income !== undefined) {
      checks++;
      if (user.income <= scheme.max_income) score++;
    }

    // OCCUPATION
    if (scheme.occupation !== "all") {
      checks++;
      if (scheme.occupation === user.occupation) score++;
    }

    // CATEGORY
    if (scheme.category !== "all") {
      checks++;

      const categoryMatch = Array.isArray(scheme.category)
        ? scheme.category.includes(user.category)
        : scheme.category === user.category;
      if (categoryMatch) score++;
    }

    // GENDER
    if (scheme.gender !== "all") {
      checks++;
      if (scheme.gender === user.gender) score++;
    }

    // DISABILITY
    if (scheme.disability !== "all") {
      checks++;
      if (scheme.disability === user.disability) score++;
    }

    // STATE
    if (scheme.state !== "all") {
      checks++;
      if (scheme.state === user.state) score++;
    }

    const percentage = checks === 0
      ? 100
      : (score / checks) * 100;

    totalScore += percentage;

    if (percentage >= 75)
      eligible.push({ ...scheme, matchScore: Math.round(percentage) });

    else if (percentage >= 40)
      partial.push({ ...scheme, matchScore: Math.round(percentage) });

    else
      notEligible.push({ ...scheme, matchScore: Math.round(percentage) });

  });

  const confidenceScore =
    Math.round(totalScore / schemes.length);

  res.json({
    score: confidenceScore,
    eligible,
    partial,
    notEligible
  });

};

export default checkEligibility;
