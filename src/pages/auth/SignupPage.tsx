
import { useState } from 'react'
import { signup } from '../../api/memberApi'
import { useNavigate } from 'react-router-dom'

function SignupPage() {
    const [memberId, setMemberId] = useState('')
    const [password, setPassword] = useState('')
    const [nickname, setNickname] = useState('')
    const [gender, setGender] = useState('')

    const [regionInput, setRegionInput] = useState('')
    const [regionCode, setRegionCode] = useState('')
    const [showRegions, setShowRegions] = useState(false)

    const navigate = useNavigate()

    const regions = [
        { name: '서울특별시', code: '11' },
        { name: '부산광역시', code: '21' },
        { name: '대구광역시', code: '22' },
        { name: '인천광역시', code: '23' },
        { name: '광주광역시', code: '24' },
        { name: '대전광역시', code: '25' },
        { name: '울산광역시', code: '26' },
        { name: '세종특별자치시', code: '29' },
        { name: '경기도', code: '31' },
        { name: '강원특별자치도', code: '32' },
        { name: '충청북도', code: '33' },
        { name: '충청남도', code: '34' },
        { name: '전북특별자치도', code: '35' },
        { name: '전라남도', code: '36' },
        { name: '경상북도', code: '37' },
        { name: '경상남도', code: '38' },
        { name: '제주특별자치도', code: '39' },
    ]

    const filteredRegions = regions.filter((region) =>
        region.name.includes(regionInput.trim())
    )

    const selectRegion = (region: typeof regions[number]) => {
        setRegionInput(region.name)
        setRegionCode(region.code)
        setShowRegions(false)
    }

    const handleSignup = async () => {
        if (!memberId || !password || !nickname || !gender || !regionCode) {
            alert('모든 항목을 입력하고 지역을 선택해주세요.')
            return
        }

        try {
            await signup({
                member_id: memberId,
                password: password,
                nickname: nickname,
                gender: gender,
                region_code: regionCode,
            })

            alert('회원가입이 완료되었습니다.')
            navigate('/login')
        } catch (error) {
            alert('회원가입에 실패했습니다.')
            console.error(error)
        }
    }

    return (
        <form
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
            }}
            onSubmit={(e) => {
                e.preventDefault()
                handleSignup()
            }}
        >
            <h2
                className="section-title"
                style={{
                    marginTop: '20px',
                    marginBottom: '10px',
                }}
            >
                회원가입
            </h2>

            {/* 아이디 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label">아이디</label>
                <input
                    className="input-field"
                    type="text"
                    placeholder="아이디"
                    value={memberId}
                    style={{ width: '220px' }}
                    onChange={(e) => setMemberId(e.target.value)}
                />
            </div>

            {/* 비밀번호 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label">비밀번호</label>
                <input
                    className="input-field"
                    type="password"
                    placeholder="비밀번호"
                    value={password}
                    style={{ width: '220px' }}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            {/* 닉네임 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label">닉네임</label>
                <input
                    className="input-field"
                    type="text"
                    placeholder="닉네임"
                    value={nickname}
                    style={{ width: '220px' }}
                    onChange={(e) => setNickname(e.target.value)}
                />
            </div>

            {/* 성별 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label">성별</label>
                <select
                    className="input-field"
                    value={gender}
                    style={{ width: '220px' }}
                    onChange={(e) => setGender(e.target.value)}
                >
                    <option value="">성별 선택</option>
                    <option value="male">남성</option>
                    <option value="female">여성</option>
                </select>
            </div>

            {/* 지역 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label">지역</label>

                <div style={{ width: '220px', position: 'relative' }}>
                    <input
                        className="input-field"
                        type="text"
                        placeholder="시, 도 단위로 검색해주세요"
                        value={regionInput}
                        style={{ width: '100%' }}
                        onChange={(e) => {
                            setRegionInput(e.target.value)
                            setRegionCode('')
                            setShowRegions(true)
                        }}
                        onFocus={() => {
                            if (regionInput) setShowRegions(true)
                        }}
                    />

                    {showRegions && regionInput.trim() && (
                        <div
                            style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                width: '100%',
                                maxHeight: '180px',
                                overflowY: 'auto',
                                backgroundColor: 'white',
                                border: '1px solid var(--color-border)',
                                borderRadius: '8px',
                                zIndex: 10,
                            }}
                        >
                            {filteredRegions.length > 0 ? (
                                filteredRegions.map((region) => (
                                    <button
                                        key={region.code}
                                        type="button"
                                        onClick={() => selectRegion(region)}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '10px 14px',
                                            border: 'none',
                                            backgroundColor: 'white',
                                            color: 'var(--color-text)',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        {region.name}
                                    </button>
                                ))
                            ) : (
                                <p
                                    style={{
                                        padding: '10px 14px',
                                        margin: 0,
                                        fontSize: '13px',
                                        color: 'var(--color-text-muted)',
                                    }}
                                >
                                    일치하는 지역이 없습니다.
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <button
                className="button"
                type="submit"
                style={{
                    width: '200px',
                    marginTop: '12px',
                }}
            >
                회원가입
            </button>
        </form>
    )
}

export default SignupPage