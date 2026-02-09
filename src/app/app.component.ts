import { Component } from '@angular/core';
import { ApiDemoComponent } from './@component/apidemo/apidemo.component';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router'; // 1. 引

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ApiDemoComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  // 定義所有可用的縣市資料
  cities = [
  { name: '宜蘭縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-001?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '桃園市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-005?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '新竹縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-009?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '苗栗縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-013?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '彰化縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-017?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '南投縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-021?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` }, // 你原本寫 023（那是未來1週）
  { name: '雲林縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-025?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '嘉義縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-029?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '屏東縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-033?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '臺東縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-037?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '花蓮縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-041?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '澎湖縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-045?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },

  { name: '基隆市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-049?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '新竹市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-053?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` }, // 你原本寫 011（那是新竹縣未來1週）
  { name: '嘉義市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-057?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },

  { name: '台北市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-061?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '高雄市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '新北市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-069?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` }, // 你原本寫 071（那是未來1週）
  { name: '台中市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-073?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '台南市', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-077?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },

  { name: '連江縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-081?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` },
  { name: '金門縣', url: `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-085?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=30&sort=time` }
];



  // 預設選中第一個 (高雄)
  currentCityUrl = this.cities[0].url;

  // 切換縣市的函式
  switchCity(event: any) {
    this.currentCityUrl = event.target.value;
  }
}
