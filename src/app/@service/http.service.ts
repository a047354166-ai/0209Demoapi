import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor(private http: HttpClient) { }
  //讀取
  getData(url: string) {
    return this.http.get(url);
  }
  //新增
  postData(url: string, data: any) {
    return this.http.post(url, data);
  }
  //修改
  putData(url: string, data: any) {
    return this.http.put(url, data);
  }
  //更新
  patchData(url: string, data: any) {
    return this.http.patch(url, data);
  }
  //刪除
  deleteData(url: string) {
    return this.http.delete(url);
  }

}
