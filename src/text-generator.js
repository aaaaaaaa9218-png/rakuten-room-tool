export function generateRoomText(product) {
  const {
    name,
    category,
    target,
    goodPoints,
    honestPoint,
    hashtags
  } = product;

  const goodPointText = goodPoints.map((point) => `・${point}`).join('\n');
  const hashtagText = hashtags.map((tag) => `#${tag}`).join(' ');

  return `${name}

${target}におすすめしたい${category}です。

良いと思ったところ
${goodPointText}

${honestPoint ? `正直な感想：${honestPoint}\n` : ''}
楽天ROOMに載せるなら、普段使いしやすさやリアルな使用感が伝わるように紹介すると良さそうです。

${hashtagText}`;
}
