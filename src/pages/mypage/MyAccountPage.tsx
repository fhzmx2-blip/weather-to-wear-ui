
import { useEffect, useState } from 'react'
import {
    getMyInfo,
    updateMyInfo,
    type MyInfo,
} from '../../api/memberApi'

function MyAccountPage() {
    const [myInfo, setMyInfo] = useState<MyInfo | null>(null)

    const [nickname, setNickname] = useState('')
    const [gender, setGender] = useState('')
    const [regionInput, setRegionInput] = useState('')
    const [regionCode, setRegionCode] = useState('')
    const [showRegions, setShowRegions] = useState(false)

    // 비밀번호 변경
    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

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

    useEffect(() => {
        const fetchMyInfo = async () => {
            try {
                const data = await getMyInfo()

                setMyInfo(data)
                setNickname(data.nickname)
                setGender(data.gender)
                setRegionCode(data.region_code)

                const region = regions.find(
                    (item) => item.code === data.region_code
                )

                setRegionInput(region?.name ?? '')
            } catch (error) {
                console.error('회원정보 조회 실패:', error)
                alert('회원정보를 불러오지 못했습니다.')
            }
        }

        fetchMyInfo()
    }, [])

    const selectRegion = (region: typeof regions[number]) => {
        setRegionInput(region.name)
        setRegionCode(region.code)
        setShowRegions(false)
    }

    const resetPasswords = () => {
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
    }

    const handleUpdate = async () => {
        if (!nickname.trim() || !gender || !regionCode) {
            alert('모든 항목을 입력하고 지역을 선택해 주세요.')
            return
        }

        if (nickname.trim().length > 10) {
            alert('닉네임은 10자 이하로 입력해 주세요.')
            return
        }

        const passwordChangeRequested =
            currentPassword !== '' ||
            newPassword !== '' ||
            confirmPassword !== ''

        if (passwordChangeRequested) {
            if (!currentPassword || !newPassword || !confirmPassword) {
                alert('비밀번호를 변경하려면 모든 비밀번호 항목을 입력해 주세요.')
                return
            }

            const passwordPattern =
                /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?`~]{4,18}$/

            if (!passwordPattern.test(newPassword)) {
                alert('새 비밀번호는 영문, 숫자, 특수문자를 사용해 4~18자로 입력해 주세요.')
                return
            }

            if (newPassword !== confirmPassword) {
                alert('새 비밀번호가 일치하지 않습니다.')
                return
            }
        }

        try {
            await updateMyInfo({
                nickname: nickname.trim(),
                gender,
                region_code: regionCode,
                ...(passwordChangeRequested && {
                    currentPassword,
                    newPassword,
                }),
            })

            if (myInfo) {
                setMyInfo({
                    ...myInfo,
                    nickname: nickname.trim(),
                    gender,
                    region_code: regionCode,
                })
            }

            resetPasswords()
            setShowRegions(false)
            alert('회원정보가 수정되었습니다.')
        } catch (error) {
            console.error('회원정보 수정 실패:', error)
            alert('회원정보 수정에 실패했습니다.')
        }
    }

    const handleCancel = () => {
        if (!myInfo) return

        setNickname(myInfo.nickname)
        setGender(myInfo.gender)
        setRegionCode(myInfo.region_code)

        const region = regions.find(
            (item) => item.code === myInfo.region_code
        )

        setRegionInput(region?.name ?? '')
        setShowRegions(false)
        resetPasswords()
    }

    if (!myInfo) {
        return <p>회원정보를 불러오는 중입니다.</p>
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
                handleUpdate()
            }}
        >
            <h2 className="section-title">
                회원정보 관리
            </h2>

            {/* 아이디 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>아이디</label>
                <input
                    className="input-field"
                    type="text"
                    value={myInfo.member_id}
                    disabled
                    style={{ width: '220px' }}
                />
            </div>

            {/* 닉네임 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>닉네임</label>
                <input
                    className="input-field"
                    type="text"
                    placeholder="닉네임"
                    value={nickname}
                    maxLength={10}
                    style={{ width: '260px' }}
                    onChange={(e) => setNickname(e.target.value)}
                />
            </div>

            {/* 성별 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>성별</label>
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
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>지역</label>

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

            {/* 비밀번호 변경 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>현재 비밀번호</label>
                <input
                    className="input-field"
                    type="password"
                    placeholder="현재 비밀번호"
                    value={currentPassword}
                    style={{ width: '220px' }}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                />
            </div>

            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>새 비밀번호</label>
                <input
                    className="input-field"
                    type="password"
                    placeholder="새 비밀번호"
                    value={newPassword}
                    maxLength={18}
                    style={{ width: '220px' }}
                    onChange={(e) => setNewPassword(e.target.value)}
                />
            </div>

            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>비밀번호 확인</label>
                <input
                    className="input-field"
                    type="password"
                    placeholder="새 비밀번호 확인"
                    value={confirmPassword}
                    maxLength={18}
                    style={{ width: '220px' }}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </div>

            {/* 가입일 */}
            <div className="form-row" style={{ width: '310px' }}>
                <label className="form-label" style={{ width: '110px', flexShrink: 0, textAlign: "left" }}>가입일</label>
                <input
                    className="input-field"
                    type="text"
                    value={myInfo.created_at?.slice(0, 10) ?? ''}
                    disabled
                    style={{ width: '220px' }}
                />
            </div>

            {/* 버튼 */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button
                    className="button"
                    type="button"
                    onClick={handleCancel}
                >
                    취소
                </button>

                <button
                    className="button"
                    type="submit"
                >
                    저장
                </button>
            </div>
        </form>
    )
}

export default MyAccountPage
