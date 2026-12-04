import { useState } from 'react'
import useAuthStore from '../../stores/authStore'
import MyAccountPage from './MyAccountPage'
import MyPostPage from './MyPostPage'
import MyCommentPage from './MyCommentPage'
import MyClosetPage from './MyClosetPage'

const regions = [
    { code: '11', name: '서울특별시' },
    { code: '21', name: '부산광역시' },
    { code: '22', name: '대구광역시' },
    { code: '23', name: '인천광역시' },
    { code: '24', name: '광주광역시' },
    { code: '25', name: '대전광역시' },
    { code: '26', name: '울산광역시' },
    { code: '29', name: '세종특별자치시' },
    { code: '31', name: '경기도' },
    { code: '32', name: '강원특별자치도' },
    { code: '33', name: '충청북도' },
    { code: '34', name: '충청남도' },
    { code: '35', name: '전북특별자치도' },
    { code: '36', name: '전라남도' },
    { code: '37', name: '경상북도' },
    { code: '38', name: '경상남도' },
    { code: '39', name: '제주특별자치도' },
]

function MyPage() {
    const [activeMenu, setActiveMenu] = useState('account')
    const { memberId, nickname, regionCode } = useAuthStore()

    const regionName = regions.find(
        (region) => region.code === regionCode
    )?.name ?? '지역 정보 없음'

    const menuList = [
        { id: 'account', name: '회원정보관리' },
        { id: 'post', name: '내가 쓴 글' },
        { id: 'comment', name: '내가 쓴 댓글' },
        { id: 'closet', name: '나의 옷장' },
    ]

    return (
        <div className="main-content">
            <div className="mypage-layout">
                <aside className="mypage-sidebar">
                    <div className="box">
                        <h3 className="box-title">
                            {nickname} ({memberId})님,<br/>안녕하세요.
                        </h3>
                        <p className="box-description">
                            {regionName}
                        </p>
                    </div>

                    <div className="box">
                        <h3 className="box-title">마이페이지</h3>

                        <nav className="mypage-menu">
                            {menuList.map((menu) => (
                                <button
                                    key={menu.id}
                                    type="button"
                                    className={`mypage-menu-button ${
                                        activeMenu === menu.id ? 'active' : ''
                                    }`}
                                    onClick={() => setActiveMenu(menu.id)}
                                >
                                    {menu.name}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                <section className="box mypage-content">
                    {activeMenu === 'account' && <MyAccountPage />}
                    {activeMenu === 'post' && <MyPostPage />}
                    {activeMenu === 'comment' && <MyCommentPage />}
                    {activeMenu === 'closet' && <MyClosetPage />}
                </section>
            </div>
        </div>
    )
}

export default MyPage