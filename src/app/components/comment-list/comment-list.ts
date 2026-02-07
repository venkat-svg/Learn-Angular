import { ChangeDetectorRef, Component,inject ,signal, WritableSignal} from '@angular/core';
import { CommentServices } from '../../services/comment-services';
import { Comment } from '../../models/comment';

@Component({
  selector: 'app-comment-list',
  imports: [],
  templateUrl: './comment-list.html',
  styleUrl: './comment-list.css',
})
export class CommentList {
 commentService = inject(CommentServices);
  /*changeDetectorRef = inject(ChangeDetectorRef)
  commentArr:any = signal([]);*/
  commentArr: WritableSignal<Comment[]> = signal([]); //specifying type of signal as Comment array

  ngOnInit() {
    this.commentService.getAllComments().subscribe((response: Comment[]) => {
        this.commentArr.set(response);
        /* this.commentArr = response;*/
        // this.changeDetectorRef.markForCheck();
        // console.log(this.commentArr)
      })
  }}


