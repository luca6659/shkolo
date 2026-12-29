import type { Story } from '../stories'

function PaperBird({ x, y, size }: { x: number; y: number; size: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} stroke="#192f3d" strokeWidth="2.4" strokeLinejoin="round">
    <path d="M0 53 63 38 117 3 95 49 142 21 160 33 141 31 101 73 78 66 47 85 57 62Z" fill="#b0d3ea" />
    <path d="M0 53 73 54 39 3 104 43 142 21 115 45 101 73 57 62Z" fill="#fffef5" />
    <path d="M73 54 104 43 101 73Z" fill="#daedf6" />
    <path d="M57 62 73 54 101 73Z" fill="#82b6d0" />
  </g>
}

function NightSky() {
  return <>
    <rect width="400" height="132" fill="#2b4060" />
    <circle cx="244" cy="62" r="48" fill="#ffdb76" />
    <path fill="#465f87" d="M0 119V94H37V75H64V98H99V86H119V108H159V85H179V100H203V80H233V104H257V74H289V59H323V82H342V54H367V71H400V132H0Z"/>
    <path fill="#182d43" d="M0 132V96L37 77 68 104V132H76V115L123 90 150 109V132H164V112L206 92 241 118V132H251V102L293 85 317 103V132H323V80L369 55 400 82V132Z"/>
    <path fill="#ffdc83" d="M29 102h9v12h-9zM47 102h8v12h-8zM116 112h9v11h-9zM279 107h12v13h-12zM337 87h9v12h-9zM354 87h8v12h-8zM354 108h8v12h-8z"/>
    <path d="M132 23l3 9 9 3-9 3-3 8-3-8-9-3 9-3zm169 9 2 6 6 2-6 2-2 6-2-6-6-2 6-2zM68 15l2 4 5 2-5 2-2 4-1-4-5-2 5-2z" fill="#fdf7c4"/>
    <g className="story-crane"><PaperBird x={133} y={22} size={0.92} /></g>
    <g className="story-flock">
      <PaperBird x={53} y={40} size={0.38} />
      <PaperBird x={313} y={11} size={0.4} />
    </g>
  </>
}

function Pines() {
  return <>
    <rect width="400" height="132" fill="#205250" />
    <circle cx="234" cy="34" r="21" fill="#fff3bc" />
    <path d="M0 78Q52 20 133 61T279 62Q343 24 400 53V132H0Z" fill="#417873" />
    {[15, 45, 79, 120, 143, 265, 290, 353, 391].map((x,i) =>
      <path key={x} transform={`translate(${x}, ${[5,38,10,29,47,46,19,12,36][i]})`}
        fill="#143e36" d="M0 0-23 48H-12L-31 76H-19L-39 106H39L19 76H31L12 48H23Z" />)}
    <path d="M0 89Q58 76 128 95T254 88Q338 68 400 95V132H0Z" fill="#91b478" />
    <path d="M208 97C171 111 225 112 145 132H221Q256 120 220 108T225 96Z" fill="#f6d78c"/>
    <path d="M149 65H242V101H149Z" fill="#794737" />
    <path d="M182 66 215 38 245 65V101H182Z" fill="#b56344"/>
    <path d="M162 56V31H174V46M132 69 160 35H216L255 69H242L215 45 190 69Z" fill="#122f31"/>
    <path d="M159 76H173V89H159ZM214 77H227V101H214ZM192 76H204V89H192Z" fill="#ffdb76"/>
    <path d="M0 132V107L32 57H16L57 0 88 61H74L111 115 151 132ZM400 132V60L354 0 321 52H336L308 91H323L271 132Z" fill="#0d302d"/>
    <path d="M155 18h4m-2-2v4m135-9h4m-2-2v4M94 32h4m-2-2v4m99-14h4m-2-2v4" stroke="#ffeda0" strokeWidth="2" strokeLinecap="round"/>
  </>
}

function Mushrooms() {
  return <>
    <rect width="400" height="132" fill="#ffd888" />
    <circle cx="180" cy="73" r="64" fill="#fff0bf"/>
    <path d="M0 54Q43 30 113 87L186 126 303 56Q370 24 400 45V132H0Z" fill="#c0c56d"/>
    <path d="M0 68Q30 48 59 99 53 47 111 96 116 56 159 119L245 113Q300 49 303 87 381 9 400 86V132H0Z" fill="#4b8249"/>
    <path d="M0 100Q42 78 135 107T276 98Q351 71 400 95V132H0Z" fill="#173e32"/>
    {[{x:125,y:10,k:1},{x:214,y:40,k:0.76},{x:87,y:65,k:0.51}].map(({x,y,k})=>
      <g key={x} transform={`translate(${x} ${y}) scale(${k})`} stroke="#562e27" strokeWidth="2.5">
        <path d="M38 50C43 89 16 105 38 112Q55 117 72 111C86 102 61 78 66 46Z" fill="#fff4d5"/>
        <path d="M36 85Q50 68 68 81L65 50H39Z" fill="#e5b173" stroke="none"/>
        <path d="M4 53C6 21 34 2 55 2 88 2 106 35 105 50 105 70 4 72 4 53Z" fill="#d05435"/>
        <path d="M3 51Q54 34 105 50C113 74-4 76 3 51Z" fill="#ffdf9c"/>
        <path d="M29 51 40 59M44 49 47 57M81 52 70 59M66 49 63 57" fill="none" stroke="#a8613e" strokeLinecap="round"/>
        <path d="M27 28Q37 14 53 14" stroke="#ff9470" strokeWidth="5" strokeLinecap="round" fill="none"/>
      </g>)}
    <path d="M52 130Q19 83 67 112Q62 70 90 124L146 132Q132 101 172 130Q194 85 199 124L259 132Q253 88 283 118Q284 75 305 111Q365 76 335 132Z" fill="#75ac54"/>
  </>
}

function OpenWindow() {
  return <>
    <rect width="400" height="132" fill="#f2ac64"/>
    <path d="M61 0H345V119H61Z" fill="#fff5de"/>
    <path d="M76 0H331V110H76Z" fill="#8aceda"/>
    <circle cx="134" cy="37" r="26" fill="#ffe275"/>
    <path d="M76 75Q108 42 148 66T234 70Q270 43 331 85V110H76Z" fill="#e3f1da"/>
    <path d="M76 97Q112 70 193 99 284 55 331 90V110H76Z" fill="#74aaa0"/>
    <path d="M0 0H73Q78 42 44 71L61 132H0ZM400 0H327Q334 51 357 68L339 132H400Z" fill="#cb6046"/>
    <path d="M32 0Q30 37 22 61M368 0Q365 21 379 54" stroke="#953f36" strokeWidth="6" fill="none"/>
    <path d="M273 0 311 14V110L273 125Z" stroke="#254747" fill="#c0e4e2" strokeWidth="5" />
    <path d="M0 122H400V132H0Z" fill="#874934"/>
    <path d="M102 119 126 94 174 103 221 94 246 119 174 127Z" stroke="#63352a" strokeWidth="4" fill="#ffce80"/>
    <path d="M117 112 133 87Q163 87 175 101 192 88 216 87L234 112Q195 107 175 122 154 107 117 112Z" fill="#fffdf2"/>
    <path d="M175 104V121" stroke="#da9a69" strokeWidth="3"/>
    <path d="M177 66 193 54Q199 39 217 49Q242 14 265 23L241 51 279 63 248 71 258 80Q221 83 206 63Z" fill="#173f4b"/>
    <path d="M209 54Q175 37 178 8L233 48Q231 66 209 54" fill="#397589"/>
    <circle cx="204" cy="54" r="2.5" fill="#fff"/>
    <path d="M177 66 193 54 197 62Z" fill="#d77632"/>
  </>
}

export default function StoryCover({ id }: { id: Story['id'] }) {
  const Art = { paper: NightSky, forest: Pines, mushrooms: Mushrooms, window: OpenWindow }[id]
  return <svg className="story-cover" viewBox="0 0 400 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <Art />
  </svg>
}
