import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
  {
    id: 1,
    question: '国际空间站的轨道高度大约是多少？',
    options: ['200km', '400km', '600km', '800km'],
    correct: 1,
    explanation: '国际空间站运行在约400公里高度的近地轨道上。'
  },
  {
    id: 2,
    question: '宇航员在太空中每天可以看到多少次日出？',
    options: ['1次', '8次', '16次', '24次'],
    correct: 2,
    explanation: 'ISS每90分钟绕地球一圈，所以每天能看到约16次日出日落。'
  },
  {
    id: 3,
    question: '失重体验需要达到什么高度？',
    options: ['50km', '80km', '100km', '200km'],
    correct: 2,
    explanation: '太空的边界一般定义为100公里的卡门线，超过此高度即可体验失重。'
  },
  {
    id: 4,
    question: '地球到月球的平均距离约为？',
    options: ['28万公里', '38万公里', '48万公里', '58万公里'],
    correct: 1,
    explanation: '地球到月球的平均距离约为38.4万公里。'
  },
  {
    id: 5,
    question: '宇航员在太空漫步时用什么与飞船保持连接？',
    options: ['安全绳', '无线电', 'GPS', '磁力'],
    correct: 0,
    explanation: '宇航员通过安全绳与飞船连接，以防飘走。'
  },
  {
    id: 6,
    question: '太空中宇航员如何饮水？',
    options: ['用吸管', '用杯子', '从水袋挤出', '以上方式都可以'],
    correct: 3,
    explanation: '在微重力环境下，水会形成球形，宇航员可以用各种方式饮水。'
  }
];

function QuizOption({ option, index, isSelected, isCorrect, showResult, onClick }) {
  const letters = ['A', 'B', 'C', 'D'];

  let bgClass = 'bg-white/5 border-white/10 hover:border-white/30';
  let textClass = 'text-white/80';

  if (showResult) {
    if (isCorrect) {
      bgClass = 'bg-green-500/20 border-green-500/50';
      textClass = 'text-green-400';
    } else if (isSelected && !isCorrect) {
      bgClass = 'bg-red-500/20 border-red-500/50';
      textClass = 'text-red-400';
    }
  } else if (isSelected) {
    bgClass = 'bg-stellar-gold/20 border-stellar-gold/50';
    textClass = 'text-stellar-gold';
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={showResult}
      whileHover={!showResult ? { scale: 1.02, x: 5 } : {}}
      whileTap={!showResult ? { scale: 0.98 } : {}}
      className={`w-full p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer bg-transparent ${bgClass}`}
    >
      <div className="flex items-center gap-4">
        <span className={`font-mono text-sm w-8 h-8 rounded-lg flex items-center justify-center ${isSelected || (showResult && isCorrect) ? 'bg-stellar-gold/20' : 'bg-white/5'}`}
          style={showResult && isCorrect ? { color: '#22c55e' } : {}}>
          {showResult && isCorrect ? '✓' : letters[index]}
        </span>
        <span className={`font-mono text-sm ${textClass}`}>{option}</span>
      </div>
    </motion.button>
  );
}

export default function SpaceQuiz({ t }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answered, setAnswered] = useState([]);

  const handleSelect = (index) => {
    if (showResult) return;
    setSelected(index);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    setShowResult(true);
    setAnswered([...answered, selected === questions[currentQ].correct]);

    if (selected === questions[currentQ].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
    setAnswered([]);
  };

  const progress = ((currentQ + (showResult ? 1 : 0)) / questions.length) * 100;

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-stellar-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-earth-blue/5 rounded-full blur-[120px]" />

      <div className="relative max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-stellar-gold text-xs tracking-[0.4em] mb-4 uppercase"
          >
            Space Quiz
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {t?.quiz?.title || '太空知识挑战'}
          </motion.h2>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/40 text-xs font-mono">
              {finished ? '完成' : `题目 ${currentQ + 1}/${questions.length}`}
            </span>
            <span className="text-stellar-gold text-xs font-mono">
              {score} 正确
            </span>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-stellar-gold to-earth-blue"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-gradient-to-b from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
            >
              {/* Question */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-stellar-gold/20 flex items-center justify-center">
                    <span className="font-orbitron text-stellar-gold text-sm">{currentQ + 1}</span>
                  </div>
                  <span className="text-white/40 text-xs font-mono">太空知识问答</span>
                </div>
                <h3 className="font-orbitron text-xl md:text-2xl text-white leading-relaxed">
                  {questions[currentQ].question}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {questions[currentQ].options.map((option, i) => (
                  <QuizOption
                    key={i}
                    option={option}
                    index={i}
                    isSelected={selected === i}
                    isCorrect={i === questions[currentQ].correct}
                    showResult={showResult}
                    onClick={() => handleSelect(i)}
                  />
                ))}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-8 p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-lg">
                        {selected === questions[currentQ].correct ? '💚' : '💡'}
                      </span>
                      <div>
                        <div className="text-white/60 text-sm mb-1">
                          {selected === questions[currentQ].correct ? '回答正确！' : '解析'}
                        </div>
                        <p className="text-white/40 text-sm">{questions[currentQ].explanation}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Buttons */}
              <div className="flex gap-4">
                {!showResult ? (
                  <motion.button
                    onClick={handleConfirm}
                    disabled={selected === null}
                    whileHover={selected !== null ? { scale: 1.02 } : {}}
                    whileTap={selected !== null ? { scale: 0.98 } : {}}
                    className={`flex-1 py-4 rounded-xl font-orbitron text-sm tracking-wider transition-all duration-300 cursor-pointer border-none ${
                      selected !== null
                        ? 'bg-stellar-gold text-deep-space'
                        : 'bg-white/10 text-white/30 cursor-not-allowed'
                    }`}
                  >
                    确认答案
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={handleNext}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-4 rounded-xl font-orbitron text-sm tracking-wider bg-stellar-gold text-deep-space transition-all duration-300 cursor-pointer border-none"
                  >
                    {currentQ < questions.length - 1 ? '下一题' : '查看结果'}
                  </motion.button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-b from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
                style={{
                  background: score >= 5
                    ? 'linear-gradient(135deg, #d4af37, #f4e4bc)'
                    : score >= 3
                    ? 'linear-gradient(135deg, #4a90d9, #87ceeb)'
                    : 'linear-gradient(135deg, #666, #999)'
                }}
              >
                <span className="font-orbitron text-4xl text-deep-space font-bold">
                  {score}/{questions.length}
                </span>
              </motion.div>

              <h3 className="font-orbitron text-2xl text-white mb-2">
                {score >= 5 ? '太空专家！' : score >= 3 ? '不错的成绩！' : '继续学习！'}
              </h3>
              <p className="text-white/50 mb-8">
                {score >= 5
                  ? '你对太空知识了解非常深入！'
                  : score >= 3
                  ? '你对太空有基本了解，还可以更进一步。'
                  : '建议了解更多太空知识，预订一次真正的太空之旅！'}
              </p>

              <motion.button
                onClick={handleRestart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl font-orbitron text-sm bg-stellar-gold text-deep-space transition-all duration-300 cursor-pointer border-none"
              >
                再来一次
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
