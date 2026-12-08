import type { Bonus } from '../types';

// Envies d’exemple, fictives : aucune ne provient des notes d’un voyageur.
// Les lieux cités sont publics ; tarifs et horaires restent à vérifier.
const amap = (query: string) => `https://uri.amap.com/search?keyword=${encodeURIComponent(query)}&callnative=1`;

export const bonusItems: Bonus[] = [
  {
    id: 'beijing-canard-laque', cityId: 'beijing', title: 'Canard laqué', chineseName: '北京烤鸭', category: 'food',
    description: 'Goûter le canard laqué servi avec crêpes fines, ciboule et sauce sucrée. Choisir l’adresse sur place.',
    budget: 'Moyen', amapUrl: amap('北京 烤鸭'),
    tip: 'Exemple fictif : réserver le soir, les salles se remplissent vite.',
  },
  {
    id: 'beijing-jiaozi', cityId: 'beijing', title: 'Raviolis jiaozi', chineseName: '饺子', category: 'food',
    description: 'Raviolis bouillis ou poêlés, commandés au poids (两).',
    budget: 'Petit',
    tip: 'Une portion de 半斤 suffit souvent pour deux.',
  },
  {
    id: 'beijing-coucher-jingshan', cityId: 'beijing', title: 'Coucher de soleil sur le palais', chineseName: '景山 万春亭', category: 'photo',
    description: 'Vue sur les toits dorés depuis le pavillon du parc Jingshan.',
    amapUrl: amap('景山公园 万春亭'),
  },
  {
    id: 'beijing-qianmen', cityId: 'beijing', title: 'Rue piétonne de Qianmen', chineseName: '前门大街', category: 'shopping',
    description: 'Boutiques anciennes et enseignes historiques, au sud de la place Tian’anmen.',
    address: '北京市东城区前门大街', amapUrl: amap('北京 前门大街'),
  },
  {
    id: 'xian-biangbiang', cityId: 'xian', title: 'Nouilles biangbiang', chineseName: 'biangbiang面', category: 'food',
    description: 'Larges nouilles tirées à la main, servies avec piment et huile chaude.',
    budget: 'Petit',
    tip: 'Peu pimenté : 微辣 ; sans piment : 不放辣椒.',
  },
  {
    id: 'xian-roujiamo', cityId: 'xian', title: 'Roujiamo', chineseName: '肉夹馍', category: 'food',
    description: 'Petit pain garni de viande mijotée, à manger en marchant.',
    budget: 'Petit',
  },
  {
    id: 'xian-musee-histoire', cityId: 'xian', title: 'Musée d’histoire du Shaanxi', chineseName: '陕西历史博物馆', category: 'visit',
    description: 'Collections de bronzes et de céramiques. Réservation gratuite mais obligatoire, quotas limités.',
    amapUrl: amap('陕西历史博物馆'),
  },
  {
    id: 'hangzhou-lac-ouest', cityId: 'hangzhou', title: 'Lac de l’Ouest à vélo', chineseName: '西湖', category: 'photo',
    description: 'Tour du lac par la digue Su au lever du jour.',
    amapUrl: amap('杭州 西湖 苏堤'),
  },
  {
    id: 'hangzhou-the-longjing', cityId: 'hangzhou', title: 'Thé Longjing', chineseName: '龙井茶', category: 'shopping',
    description: 'Dégustation dans le village de Longjing, au milieu des plantations.',
    amapUrl: amap('杭州 龙井村'),
  },
  {
    id: 'wuzhen-teinturerie', cityId: 'wuzhen', title: 'Atelier de teinture à l’indigo', chineseName: '蓝印花布染坊', category: 'visit',
    description: 'Voir sécher les grandes toiles bleues dans la cour de l’atelier.',
    amapUrl: amap('乌镇 蓝印花布染坊'),
  },
];
