function timeScore(target) {
    const endtime = new Date(target.endtime);
    const starttime = target.starttime ? new Date(target.starttime) : new Date();
  
    const totalDays = Math.floor((endtime - starttime) / (1000 * 60 * 60 * 24));
    const today = new Date();
  
    const daysRemaining = Math.floor((endtime - today) / (1000 * 60 * 60 * 24));
    const score = Math.max(0, Math.floor((daysRemaining / totalDays) * 100));
    console.log(`${score}% of time`);
    return score;
}

module.exports = timeScore;


