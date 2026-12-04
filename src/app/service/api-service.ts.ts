import { HttpClient } from '@angular/common/http'; 
import { inject, Injectable } from '@angular/core'; 
import { Observable } from 'rxjs'; 
 
@Injectable({ 
  providedIn: 'root' 
}) 
export class ApiServiceTs { 
    private despachoUrl = "http://vmi3607581.contaboserver.net/despacho/";
 
    // Inyección moderna con inject() 
    private http = inject(HttpClient); 
 
getAbogados(): Observable<any> {
  return this.http.get(this.despachoUrl + "abogados");
}

getClientes(): Observable<any> {
  return this.http.get(this.despachoUrl + "lista");
}

getCasos(): Observable<any> {
  return this.http.get(this.despachoUrl + "asuntos");
}

guardarCliente(datos: any): Observable<any> {
  return this.http.post(this.despachoUrl + "nuevo_cliente", datos);
}
 
guardarCaso(datos: any): Observable<any> {
    return this.http.post(this.despachoUrl + 'nuevo_asunto', datos);
  }

  asignarAbogadoCaso(datos: any): Observable<any> {
    return this.http.post(this.despachoUrl + 'casos_abogados', datos);
  }
 
} 