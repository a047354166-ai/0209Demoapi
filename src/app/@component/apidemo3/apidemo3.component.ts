import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpService } from '../../@service/http.service';

@Component({
  selector: 'app-apidemo3',
  imports: [CommonModule],
  templateUrl: './apidemo3.component.html',
  styleUrl: './apidemo3.component.scss'
})
export class Apidemo3Component implements OnInit {
  // 宣告一個變數存標題，! 表示告訴程式「不用擔心，我保證它之後會有值，不會是空的」
  DatasetDescription!: string;
  // 宣告一個變數存城市名稱 (例如：高雄市)
  locationsName!: string;
  // 宣告一個陣列來存「所有的地區資料」(例如：三民區、左營區...)
  // any[] = [] 代表它是一個陣列，初始值是空的
  location: any[] = [];   // 地區所有氣象資料
  chooseLocation = '';   // 選擇地區
  weather: any[] = [];   // 初始空陣列

  constructor(private http: HttpService) {}

  ngOnInit(): void {
    this.http.getData(
      'https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-073?Authorization=CWA-5EA0D3BF-A255-4A79-BA27-46F10A9B02A8&limit=20&sort=time'
    ).subscribe((res: any) => {

      console.log("res=",res);

      const loc = res.records.Locations[0];//進到資料
      this.DatasetDescription = loc.DatasetDescription;//標題
      this.locationsName = loc.LocationsName;//高雄市
      this.location = loc.Location;//所有地區資料


      if (this.location.length > 0) {
        this.changeLocation(this.location[0]);
      }
    });
  }
  switchLocation(event: any) {
    // 1. 取得選單目前選中的值 (區域名稱，例如 "三民區")
    const selectedName = event.target.value;

    // 2. 從 location 陣列中，找到符合該名稱的那一筆完整資料
    const targetLoc = this.location.find(loc => loc.LocationName === selectedName);

    // 3. 呼叫原本的切換邏輯
    this.changeLocation(targetLoc);
  }
  changeLocation(location: any) {
   if (!location) return;
  this.chooseLocation = location.LocationName;
  // 確保 WeatherElement 存在且有資料
  this.weather = location.WeatherElement || [];
  console.log('當前區域天氣資料：', this.weather);
  }

}


