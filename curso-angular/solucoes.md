# Módulo 5: Soluções dos Exercícios – Refatorar a To-Do List

Aqui estão as soluções para os exercícios de *data binding*. O importante é que tenhas conseguido fazer a informação fluir entre a lógica e a UI.

---

## 🥉 Solução Nível Bronze: Cartão de Sneaker Dinâmico

O objetivo era mover a lógica do template para a classe do componente.

**`src/app/sneaker-card/sneaker-card.component.ts`**
```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-sneaker-card',
  templateUrl: './sneaker-card.component.html',
  styleUrls: ['./sneaker-card.component.scss']
})
export class SneakerCardComponent {
  nomeSneaker = 'Nike Air Force 1';
  urlImagem = 'https://url.da.imagem/af1.jpg';
  emStock = false;
}
```

**`src/app/sneaker-card/sneaker-card.component.html`**
```html

```

## 🥈 Solução Nível Prata: Controlo de Volume

Aqui, a função precisava de iterar sobre um array, fazer um cálculo e retornar um número. A solução também inclui o desafio extra de lidar com um array vazio.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-volume-control',
  templateUrl: './volume-control.component.html',
  styleUrls: ['./volume-control.component.scss']
})
export class VolumeControlComponent {
  volumeAtual = 50;

  aumentarVolume() {
    if (this.volumeAtual < 100) {
      this.volumeAtual++;
    }
  }

  diminuirVolume() {
    if (this.volumeAtual > 0) {
      this.volumeAtual--;
    }
  }
}
```

3.  **`src/app/volume-control/volume-control.component.html`:**
```html

```

## 🥇 Solução Nível Ouro: O Sneaker Perfeito

Este exercício combinava tudo: Arrays, Objects, operadores de comparação e lógicos (`&&`, `||`).

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-volumes',
  templateUrl: './volumes.component.html',
  styleUrls: ['./volumes.component.scss']
})
export class VolumesComponent {



  

}
```
**app.component.html**
```html

Para verificar o funcionamento da app, por favor, acesse:
https://stackblitz.com/edit/stackblitz-starters-uxffyr?file=src%2Fapp%2Fvolumes%2Fvolumes.component.ts

Note que o link da app no stackblitz pode não funcionar pois depende de permissões.



    
      
     
      
    
    
  