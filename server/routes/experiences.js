const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/experiences:
 *   get:
 *     summary: 获取太空体验套餐列表
 *     tags: [Experiences]
 *     description: 返回三种太空旅游套餐：亚轨道、轨道、深空探索
 *     responses:
 *       200:
 *         description: 体验套餐列表
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: suborbital
 *                   name:
 *                     type: string
 *                     example: 亚轨道探险
 *                   price:
 *                     type: number
 *                     example: 150000
 *                   duration:
 *                     type: string
 *                     example: 2小时
 */
router.get('/', (req, res) => {
  const experiences = [
    {
      id: 'suborbital',
      name: '亚轨道探险',
      type: 'suborbital',
      price: 150000,
      duration: '2小时',
      description: '乘坐太空飞船穿越大气层，体验失重快感，俯瞰地球曲线',
      image: '/images/suborbital.jpg',
      features: ['10分钟失重体验', '海拔100km太空边缘', '360度地球全景', '专业航天员陪同']
    },
    {
      id: 'orbital',
      name: '轨道漫步',
      type: 'orbital',
      price: 580000,
      duration: '7天',
      description: '入住国际空间站，体验真正的太空生活，漫步星河',
      image: '/images/orbital.jpg',
      features: ['国际空间站住宿', '太空漫步', '零重力体验', 'NASA认证航天员']
    },
    {
      id: 'deepspace',
      name: '深空探索',
      type: 'deepspace',
      price: 2500000,
      duration: '30天',
      description: '超越月球，飞往深空，探索宇宙未知，开启史诗级旅程',
      image: '/images/deepspace.jpg',
      features: ['月球背面探索', '星际飞行体验', '最长失重时间', '宇宙射线观测']
    }
  ];
  res.json(experiences);
});

module.exports = router;