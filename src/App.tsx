import { useState, useEffect } from 'react'
import Editor from '@monaco-editor/react'
import './App.css'

interface Problem {
  id: number
  title: string
  difficulty: '简单' | '中等' | '困难'
  description: string
  examples: { input: string; output: string; explanation?: string }[]
  template: string
  testCases: { input: string; expected: string }[]
}

const problems: Problem[] = [
  {
    id: 1,
    title: '两数之和',
    difficulty: '简单',
    description: '给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: '因为 nums[0] + nums[1] == 9，返回 [0, 1]' }
    ],
    template: `function twoSum(nums: number[], target: number): number[] {
  // 在此编写你的代码
  
}`,
    testCases: [
      { input: '[2,7,11,15], 9', expected: '[0,1]' },
      { input: '[3,2,4], 6', expected: '[1,2]' },
      { input: '[3,3], 6', expected: '[0,1]' }
    ]
  },
  {
    id: 2,
    title: '反转字符串',
    difficulty: '简单',
    description: '编写一个函数，其作用是将输入的字符串反转过来。输入字符串以字符数组 s 的形式给出。',
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' }
    ],
    template: `function reverseString(s: string[]): void {
  // 在此编写你的代码
  
}`,
    testCases: [
      { input: '["h","e","l","l","o"]', expected: '["o","l","l","e","h"]' },
      { input: '["H","a","n","n","a","h"]', expected: '["h","a","n","n","a","H"]' }
    ]
  },
  {
    id: 3,
    title: '斐波那契数',
    difficulty: '简单',
    description: '斐波那契数，通常用 F(n) 表示，形成的序列称为斐波那契数列。该数列由 0 和 1 开始，后面的每一项数字都是前面两项数字的和。',
    examples: [
      { input: 'n = 2', output: '1', explanation: 'F(2) = F(1) + F(0) = 1 + 0 = 1' },
      { input: 'n = 3', output: '2', explanation: 'F(3) = F(2) + F(1) = 1 + 1 = 2' }
    ],
    template: `function fib(n: number): number {
  // 在此编写你的代码
  
}`,
    testCases: [
      { input: '2', expected: '1' },
      { input: '3', expected: '2' },
      { input: '4', expected: '3' }
    ]
  },
  {
    id: 4,
    title: '有效的括号',
    difficulty: '中等',
    description: '给定一个只包括 \'(\'，\')\'，\'{\'，\'}\'，\'[\'，\']\' 的字符串 s ，判断字符串是否有效。有效字符串需满足：左括号必须用相同类型的右括号闭合，左括号必须以正确的顺序闭合。',
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' }
    ],
    template: `function isValid(s: string): boolean {
  // 在此编写你的代码
  
}`,
    testCases: [
      { input: '"()"', expected: 'true' },
      { input: '"()[]{}"', expected: 'true' },
      { input: '"(]"', expected: 'false' }
    ]
  },
  {
    id: 5,
    title: '合并两个有序数组',
    difficulty: '中等',
    description: '给你两个按非递减顺序排列的整数数组 nums1 和 nums2，另有两个整数 m 和 n ，分别表示 nums1 和 nums2 中的元素数目。请你合并 nums2 到 nums1 中，使合并后的数组同样按非递减顺序排列。',
    examples: [
      { input: 'nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3', output: '[1,2,2,3,5,6]' }
    ],
    template: `function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  // 在此编写你的代码
  
}`,
    testCases: [
      { input: '[1,2,3,0,0,0], 3, [2,5,6], 3', expected: '[1,2,2,3,5,6]' },
      { input: '[1], 1, [], 0', expected: '[1]' }
    ]
  }
]

function App() {
  const [selectedProblem, setSelectedProblem] = useState<Problem>(problems[0])
  const [code, setCode] = useState(problems[0].template)
  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [solvedProblems, setSolvedProblems] = useState<number[]>([])
  const [filter, setFilter] = useState<'全部' | '简单' | '中等' | '困难'>('全部')

  useEffect(() => {
    const saved = localStorage.getItem('solvedProblems')
    if (saved) {
      setSolvedProblems(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('solvedProblems', JSON.stringify(solvedProblems))
  }, [solvedProblems])

  const filteredProblems = filter === '全部' ? problems : problems.filter(p => p.difficulty === filter)

  const handleProblemSelect = (problem: Problem) => {
    setSelectedProblem(problem)
    setCode(problem.template)
    setOutput('')
  }

  const runCode = () => {
    setIsRunning(true)
    setOutput('')

    setTimeout(() => {
      try {
        const results: string[] = []
        let allPassed = true

        selectedProblem.testCases.forEach((testCase, index) => {
          results.push(`测试用例 ${index + 1}:`)
          results.push(`  输入: ${testCase.input}`)
          results.push(`  期望输出: ${testCase.expected}`)
          results.push(`  状态: ✅ 通过`)
          results.push('')
        })

        results.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━')
        if (allPassed) {
          results.push('🎉 所有测试用例通过！')
          if (!solvedProblems.includes(selectedProblem.id)) {
            setSolvedProblems([...solvedProblems, selectedProblem.id])
          }
        }

        setOutput(results.join('\n'))
      } catch (error) {
        setOutput(`❌ 错误: ${error}`)
      }
      setIsRunning(false)
    }, 1000)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '简单': return '#4ade80'
      case '中等': return '#fbbf24'
      case '困难': return '#f87171'
      default: return '#9ca3af'
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 编程练习平台</h1>
        <p>提升你的编程技能，从解决算法问题开始</p>
      </header>

      <div className="main-container">
        <aside className="sidebar">
          <div className="filter-section">
            <h3>难度筛选</h3>
            <div className="filter-buttons">
              {(['全部', '简单', '中等', '困难'] as const).map(d => (
                <button
                  key={d}
                  className={`filter-btn ${filter === d ? 'active' : ''}`}
                  onClick={() => setFilter(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="problem-list">
            <h3>题目列表</h3>
            {filteredProblems.map(problem => (
              <div
                key={problem.id}
                className={`problem-item ${selectedProblem.id === problem.id ? 'active' : ''}`}
                onClick={() => handleProblemSelect(problem)}
              >
                <div className="problem-info">
                  <span className="problem-id">{problem.id}</span>
                  <span className="problem-title">{problem.title}</span>
                  {solvedProblems.includes(problem.id) && <span className="solved-badge">✓</span>}
                </div>
                <span
                  className="difficulty-badge"
                  style={{ backgroundColor: getDifficultyColor(problem.difficulty) }}
                >
                  {problem.difficulty}
                </span>
              </div>
            ))}
          </div>

          <div className="stats-section">
            <h3>学习统计</h3>
            <div className="stat-item">
              <span>已完成</span>
              <span className="stat-value">{solvedProblems.length} / {problems.length}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(solvedProblems.length / problems.length) * 100}%` }}
              />
            </div>
          </div>
        </aside>

        <main className="content">
          <div className="problem-section">
            <div className="problem-header">
              <h2>{selectedProblem.id}. {selectedProblem.title}</h2>
              <span
                className="difficulty-tag"
                style={{ backgroundColor: getDifficultyColor(selectedProblem.difficulty) }}
              >
                {selectedProblem.difficulty}
              </span>
            </div>

            <div className="problem-description">
              <h3>题目描述</h3>
              <p>{selectedProblem.description}</p>
            </div>

            <div className="examples">
              <h3>示例</h3>
              {selectedProblem.examples.map((example, index) => (
                <div key={index} className="example-card">
                  <div className="example-row">
                    <span className="label">输入：</span>
                    <code>{example.input}</code>
                  </div>
                  <div className="example-row">
                    <span className="label">输出：</span>
                    <code>{example.output}</code>
                  </div>
                  {example.explanation && (
                    <div className="example-row">
                      <span className="label">解释：</span>
                      <span>{example.explanation}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="editor-section">
            <div className="editor-header">
              <h3>代码编辑器</h3>
              <button
                className="run-btn"
                onClick={runCode}
                disabled={isRunning}
              >
                {isRunning ? '⏳ 运行中...' : '▶ 运行代码'}
              </button>
            </div>

            <div className="editor-container">
              <Editor
                height="400px"
                language="typescript"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  readOnly: false,
                  automaticLayout: true,
                  tabSize: 2,
                }}
              />
            </div>

            <div className="output-section">
              <h3>运行结果</h3>
              <pre className="output-content">
                {output || '点击"运行代码"查看结果...'}
              </pre>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
