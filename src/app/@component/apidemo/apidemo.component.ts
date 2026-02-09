// 1. 這裡補上了 SimpleChanges，紅字錯誤才會消失
import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpService } from '../../@service/http.service';

@Component({
  selector: 'app-apidemo',
  standalone: true, // 建議補上這個，因為您用了 imports
  imports: [CommonModule],
  templateUrl: './apidemo.component.html',
  styleUrls: ['./apidemo.component.scss']
})
export class ApiDemoComponent implements OnInit, OnChanges {

  @Input() apiUrl: string = '';

  // --- 基本變數 ---
  DatasetDescription!: string;
  locationsName!: string;
  location: any[] = [];
  chooseLocation = '';
  weather: any[] = [];

  // --- 2. 補上時間控制變數 (HTML 需要這些) ---
  timeIndex = 0;
  timeList: any[] = [];

  constructor(private http: HttpService) {}

  ngOnInit(): void {
    if (this.apiUrl) {
      this.fetchData(this.apiUrl);
    }
  }

  // 監聽父層傳來的網址變化
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['apiUrl'] && !changes['apiUrl'].firstChange) {
      console.log('偵測到縣市切換，重新抓取資料...');
      this.fetchData(this.apiUrl);
    }
  }

  fetchData(url: string) {
    this.http.getData(url).subscribe((res: any) => {
      console.log("res=", res);
      const loc = res.records.Locations[0];
      this.DatasetDescription = loc.DatasetDescription;
      this.locationsName = loc.LocationsName;
      this.location = loc.Location;

      if (this.location.length > 0) {
        this.changeLocation(this.location[0]);
      }
    });
  }

  switchLocation(event: any) {
    const selectedName = event.target.value;
    const targetLoc = this.location.find(loc => loc.LocationName === selectedName);
    this.changeLocation(targetLoc);
  }

  changeLocation(location: any) {
    if (!location) return;

    this.chooseLocation = location.LocationName;
    this.weather = location.WeatherElement || [];

    // --- 3. 補上時間選單的產生邏輯 ---
    this.timeIndex = 0;
    this.timeList = [];

    // 找出最完整的時間表 (通常是溫度 T 或 天氣現象 Wx)
    const standardTimeElement = this.weather.find(item =>
      item.ElementName === 'T' ||
      item.ElementName === 'Temperature' ||
      item.ElementName === 'Wx'
    );

    if (standardTimeElement && standardTimeElement.Time) {
      this.timeList = standardTimeElement.Time;
    } else if (this.weather.length > 0 && this.weather[0].Time) {
      this.timeList = this.weather[0].Time;
    }

    console.log('當前區域天氣資料：', this.weather);
  }

  // --- 4. 補上切換時間的函式 ---
  switchTime(event: any) {
    this.timeIndex = parseInt(event.target.value, 10);
    console.log('切換時間 Index:', this.timeIndex);
  }
// 1. 定義所有可顯示的欄位選項 (Key 必須對應 API 回傳結構中的屬性名稱)
  displayOptions = [
    { key: 'Temperature', label: '溫度' },
    { key: 'DewPoint', label: '露點溫度' },
    { key: 'RelativeHumidity', label: '相對濕度' },
    { key: 'ApparentTemperature', label: '體感溫度' },
    { key: 'WeatherCode', label: '天氣代碼' },
    { key: 'ComfortIndex', label: '舒適度數值' }, // 包含 Max/Min ComfortIndex
    { key: 'ComfortIndexDescription', label: '舒適度指數' },
    { key: 'WindSpeed', label: '風速' },
    { key: 'WindDirection', label: '風向' },
    { key: 'ProbabilityOfPrecipitation', label: '降雨機率' },
    { key: 'Weather', label: '天氣現象' },
    { key: 'BeaufortScale', label: '蒲福風級' },
    { key: 'MaxTemperature', label: '最高溫度' },
    { key: 'MinTemperature', label: '最低溫度' },
    { key: 'MaxApparentTemperature', label: '最高體感溫度' },
    { key: 'MinApparentTemperature', label: '最低體感溫度' },
    { key: 'UVI', label: '紫外線指數' },
    { key: 'WeatherDescription', label: '綜合描述' },
  ];

  // 2. 建立一個 Set 來儲存目前被勾選的項目 (預設全選)
  selectedKeys = new Set<string>(this.displayOptions.map(o => o.key));

  // 3. 切換勾選狀態
  toggleDisplay(key: string, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      this.selectedKeys.add(key);
    } else {
      this.selectedKeys.delete(key);
    }
  }

  // 4. 關鍵函式：檢查該 weatherElement 是否包含「已被勾選」且「有值」的資料
  // 這將用於 HTML 的 @if 判斷，決定是否渲染外框
  hasSelectedData(weatherElement: any): boolean {
    const data = weatherElement?.Time?.[0]?.ElementValue?.[0];
    if (!data) return false;

    // 遍歷使用者目前勾選的所有 key
    for (const key of this.selectedKeys) {
      // 檢查資料中是否有這個 key 的值 (排除 undefined 或 null)
      // 注意：有些屬性如 MaxComfortIndex 可能歸類在 ComfortIndex 選項下，視需求調整
      if (data[key] !== undefined && data[key] !== null && data[key] !== '') {
        return true;
      }

      // 特殊處理：如果選了'ComfortIndex'，也要檢查 Max/Min ComfortIndex 是否存在
      if (key === 'ComfortIndex' && (data['MaxComfortIndex'] || data['MinComfortIndex'])) {
        return true;
      }
    }
    return false;
  }
  // 1. 新增：判斷是否已全選 (Getter)
  get isAllSelected(): boolean {
    return this.selectedKeys.size === this.displayOptions.length;
  }

  // 2. 新增：全選/取消全選功能
  toggleAll(event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;

    if (isChecked) {
      // 如果勾選，將所有 key 加入 Set
      this.displayOptions.forEach(opt => this.selectedKeys.add(opt.key));
    } else {
      // 如果取消，清空 Set
      this.selectedKeys.clear();
    }
  }
}



