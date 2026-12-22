import { useState } from 'react'
import {
  AudioLines,
  Check,
  Clock3,
  CreditCard,
  Users,
  ChevronDown,
} from 'lucide-react'

export function Art({ id }: { id: string }) {
  if (id === 'company')
    return (
      <img
        className="office"
        alt=""
        src="./office.svg"
        width="1480"
        height="384"
      />
    )
  if (id === 'mango' || id === 'melon')
    return <img src={'./' + id + '.svg'} alt="" width="480" height="216" />
  const Icon = id === 'clocks' ? Clock3 : id === 'circle' ? Users : CreditCard
  return (
    <span className={'other-art ' + id}>
      <Icon size={66} strokeWidth={1.2} />
    </span>
  )
}

export function Fusion({ zh }: { zh: boolean }) {
  const [mask, setMask] = useState([true, true, true, false])
  const sources = zh
    ? ['病历', '面部', '活动', '环境']
    : ['Records', 'Face', 'Motion', 'Room']
  const n = mask.filter(Boolean).length
  return (
    <div className="fusion">
      <div className="sources">
        {sources.map((s, i) => (
          <button
            key={s}
            aria-pressed={mask[i]}
            onClick={() => setMask(mask.map((x, j) => (i === j ? !x : x)))}
          >
            {mask[i] && <Check size={14} />}
            {s}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 400 42" aria-hidden="true">
        {mask.map((on, i) => (
          <path
            key={i}
            d={
              'M' +
              (50 + 100 * i) +
              ' 0 C' +
              (50 + 100 * i) +
              ' 26 200 12 200 42'
            }
            stroke={on ? 'var(--accent)' : 'var(--rule)'}
            strokeDasharray={on ? '' : '3 4'}
            fill="none"
            strokeWidth="1.6"
          />
        ))}
      </svg>
      <div role="status">
        {n
          ? zh
            ? '掩码注意力融合 · ' + n + ' / 4 种输入'
            : 'Masked attention · ' + n + ' of 4 inputs'
          : zh
            ? '选择至少一种输入'
            : 'Select at least one input'}
      </div>
      <small>
        {zh
          ? '架构示意，不产生患者预测。'
          : 'Architecture illustration only. No patient predictions.'}
      </small>
    </div>
  )
}

export function Spectrum({ zh }: { zh: boolean }) {
  const [rate, setRate] = useState(5)
  const wave = Array.from({ length: 501 }, (_, i) => {
    const t = i / 500
    return (
      (i ? 'L' : 'M') +
      i +
      ' ' +
      (
        41 -
        24 * Math.sin(t * rate * Math.PI * 2) -
        7 * Math.cos(t * rate * 4 * Math.PI)
      ).toFixed(2)
    )
  }).join('')
  return (
    <div className="spectrum">
      <div className="frequency">
        <AudioLines size={18} />
        {zh ? '模拟运动信号' : 'Synthetic motion signal'}
        <b>{rate} Hz</b>
      </div>
      <svg viewBox="0 0 500 116" aria-hidden="true">
        <path d={wave} stroke="var(--accent)" strokeWidth="2" fill="none" />
        {Array.from({ length: 20 }, (_, i) => (
          <rect
            key={i}
            x={25 * i}
            y={i + 1 === rate ? 79 : i + 1 === rate * 2 ? 99 : 106}
            width={21}
            height={i + 1 === rate ? 36 : i + 1 === rate * 2 ? 16 : 9}
            fill={
              i + 1 === rate || i + 1 === 2 * rate ? '#ad91ff' : 'var(--rule)'
            }
          />
        ))}
      </svg>
      <input
        aria-label={zh ? '调整频率' : 'Change frequency'}
        type="range"
        min={1}
        max={10}
        value={rate}
        onChange={(e) => setRate(Number(e.target.value))}
      />
      <small>
        {zh
          ? '拖动滑块，对比一秒内的波形与下方的频率峰值。'
          : 'Drag to compare a one-second waveform with its frequency peaks below.'}
      </small>
    </div>
  )
}

export function Lab({ zh, open }: { zh: boolean; open: (id: string) => void }) {
  const [hint, setHint] = useState(false)
  const items = [
    ['publications', zh ? '论文' : 'Publications', 13, 48],
    ['mango', zh ? '多模态融合' : 'Explore MANGO', 39, 37],
    ['company', 'OpenCompany', 50.5, 35],
    ['pokemon', 'PokémonGPT', 82, 64],
  ] as const
  return (
    <div className={'lab' + (hint ? ' reveal' : '')}>
      <img
        width="1536"
        height="1024"
        src="./lab.webp"
        alt={
          zh
            ? '夜晚的像素实验室，桌上有两台显示器，地毯上有一只睡着的猫'
            : 'My pixel lab at night with two monitors and a cat asleep by the window'
        }
      />
      {[
        [9, 13, 10],
        [30, 3, 6],
        [83, 7, 13],
        [100, 48, 7],
        [4, 86, 12],
        [91, 88, 8],
        [68, 97, 5],
        [-3, 35, 6],
      ].map(([x, y, s], i) => (
        <i
          className="spark"
          key={i}
          style={{
            left: x + '%',
            top: y + '%',
            width: s,
            animationDelay: i * -0.68 + 's',
          }}
        />
      ))}
      {items.map(([id, label, x, y]) => (
        <button
          key={id}
          className={'spot s-' + id}
          aria-label={label}
          style={{ left: x + '%', top: y + '%' }}
          onClick={() => open(id)}
        >
          <span>{label}</span>
        </button>
      ))}
      <button
        className="explore"
        onClick={() => setHint(!hint)}
        aria-pressed={hint}
        aria-label={zh ? '显示实验室入口' : 'Show lab shortcuts'}
      >
        <span>
          {hint
            ? zh
              ? '隐藏入口'
              : 'Hide shortcuts'
            : zh
              ? '探索实验室'
              : 'Explore lab'}
        </span>
        <ChevronDown size={14} />
      </button>
    </div>
  )
}
