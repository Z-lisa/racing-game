import { useStore } from '../store'

import { Keys } from './Keys'

export function Help(): JSX.Element {
  const [set, help, sound] = useStore((state) => [state.set, state.help, state.sound])

  return (
    <>
      <div className={`${sound ? 'sound' : 'nosound'}`}></div>
      <div className="help">
        {!help && (
          <button className="help-toggle-btn" onClick={() => set({ help: true })}>
            按键提示
          </button>
        )}
        <div className={`popup ${help ? 'open' : ''}`}>
          <button className="popup-close" onClick={() => set({ help: false })}>
            ×
          </button>
          <div className="popup-content">
            <h3 className="help-title">游戏操作说明</h3>
            <p className="help-desc">点击下方按键可自定义快捷键</p>
            <Keys />
          </div>
        </div>
      </div>
    </>
  )
}
